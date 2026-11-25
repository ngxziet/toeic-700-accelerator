param(
    [string]$JdkPath = $env:JAVA_HOME,
    [string]$SdkPath = $env:ANDROID_HOME,
    [string]$KeystorePath = (Join-Path $env:LOCALAPPDATA 'TOEIC-Vibe\Signing\toeic-vibe.p12')
)

$ErrorActionPreference = 'Stop'
$signingPassword = $env:TOEIC_ANDROID_STORE_PASSWORD
Remove-Item Env:TOEIC_ANDROID_STORE_PASSWORD -ErrorAction SilentlyContinue

function Invoke-BuildStep {
    param([string]$Executable, [string[]]$Arguments)
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Executable failed (exit code $LASTEXITCODE)." }
}

if (!$JdkPath) { $JdkPath = Join-Path $env:ProgramFiles 'Android\Android Studio\jbr' }
if (!$SdkPath) { $SdkPath = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
$buildTools = Join-Path $SdkPath 'build-tools\36.1.0'
$signer = Join-Path $buildTools 'apksigner.bat'
$zipalign = Join-Path $buildTools 'zipalign.exe'
foreach ($required in @((Join-Path $JdkPath 'bin\java.exe'), $signer, $zipalign, $KeystorePath)) {
    if (!(Test-Path -LiteralPath $required -PathType Leaf)) { throw "Missing required file: $required" }
}

$env:JAVA_HOME = $JdkPath
$env:ANDROID_HOME = $SdkPath
$projectRoot = Split-Path -Parent $PSScriptRoot
$manifest = Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot 'twa-manifest.json') | ConvertFrom-Json
$toolDirectory = Join-Path $env:LOCALAPPDATA 'TOEIC-Vibe\BuildTools'
$corePackage = Join-Path $toolDirectory 'node_modules\@bubblewrap\core\package.json'
$bubblewrapVersion = '1.27.0'
if (!(Test-Path -LiteralPath $corePackage) -or
    (Get-Content -Raw -LiteralPath $corePackage | ConvertFrom-Json).version -ne $bubblewrapVersion) {
    New-Item -ItemType Directory -Path $toolDirectory -Force | Out-Null
    Invoke-BuildStep 'npm.cmd' @('install', '--prefix', $toolDirectory, '--no-audit', '--no-fund', "@bubblewrap/core@$bubblewrapVersion")
}

$project = Join-Path $env:LOCALAPPDATA ('TOEIC-Vibe\Builds\' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $project -Force | Out-Null
Invoke-BuildStep 'node.exe' @((Join-Path $PSScriptRoot 'generate-project.cjs'), $toolDirectory, $project)
Push-Location -LiteralPath $project
try {
    Invoke-BuildStep '.\gradlew.bat' @('--console=plain', ':app:assembleRelease')
} finally {
    Pop-Location
}

$unsigned = Join-Path $project 'app\build\outputs\apk\release\app-release-unsigned.apk'
$aligned = Join-Path $project 'app-aligned.apk'
$signed = Join-Path $project 'toeic-vibe.apk'
Invoke-BuildStep $zipalign @('-f', '-P', '16', '4', $unsigned, $aligned)

try {
    if (!$signingPassword) {
        $encryptedPassword = "$KeystorePath.dpapi"
        if (!(Test-Path -LiteralPath $encryptedPassword -PathType Leaf)) {
            throw 'Set TOEIC_ANDROID_STORE_PASSWORD or restore the local encrypted signing password.'
        }
        $securePassword = (Get-Content -Raw -LiteralPath $encryptedPassword).Trim() | ConvertTo-SecureString
        $signingPassword = [System.Net.NetworkCredential]::new('', $securePassword).Password
    }
    $env:TOEIC_ANDROID_STORE_PASSWORD = $signingPassword
    Invoke-BuildStep $signer @('sign', '--ks', $KeystorePath, '--ks-key-alias', $manifest.signingKey.alias,
        '--ks-pass', 'env:TOEIC_ANDROID_STORE_PASSWORD', '--key-pass', 'env:TOEIC_ANDROID_STORE_PASSWORD',
        '--v4-signing-enabled', 'false', '--out', $signed, $aligned)
} finally {
    Remove-Item Env:TOEIC_ANDROID_STORE_PASSWORD -ErrorAction SilentlyContinue
}

$certificate = Invoke-BuildStep $signer @('verify', '--print-certs', $signed)
$digest = [regex]::Match(($certificate -join "`n"), '(?im)^Signer #1 certificate SHA-256 digest:\s*([a-f0-9]{64})\s*$')
if (!$digest.Success) { throw 'Could not read the APK signing fingerprint.' }
$fingerprint = ([regex]::Matches($digest.Groups[1].Value.ToUpperInvariant(), '..').Value -join ':')
$statementPath = Join-Path $projectRoot 'public\.well-known\assetlinks.json'
if (Test-Path -LiteralPath $statementPath) {
    $statement = Get-Content -Raw -LiteralPath $statementPath | ConvertFrom-Json
    $appLink = $statement | Where-Object {
        $_.target.package_name -eq $manifest.packageId -and $_.target.sha256_cert_fingerprints -contains $fingerprint
    }
    if (!$appLink) { throw "APK certificate does not match $statementPath" }
}

$downloadPath = Join-Path $projectRoot 'public\downloads'
New-Item -ItemType Directory -Path $downloadPath -Force | Out-Null
$apk = Join-Path $downloadPath 'toeic-vibe.apk'
Copy-Item -LiteralPath $signed -Destination $apk
Write-Output "APK: $apk"
Write-Output "Certificate SHA-256: $fingerprint"
Write-Output "APK SHA-256: $((Get-FileHash -LiteralPath $apk -Algorithm SHA256).Hash)"
