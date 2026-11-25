const { createRequire } = require('node:module');
const { once } = require('node:events');
const { readFile } = require('node:fs/promises');
const { createServer } = require('node:http');
const { join } = require('node:path');

async function generateProject(toolDirectory, targetDirectory) {
  const requireTool = createRequire(join(toolDirectory, 'package.json'));
  const { ConsoleLog, TwaGenerator, TwaManifest, fetchUtils } = requireTool('@bubblewrap/core');
  const manifest = await TwaManifest.fromFile(join(__dirname, 'twa-manifest.json'));

  // Bubblewrap reads icon URLs. Serve the icons from this checkout so a build
  // can include new artwork before the matching web deployment goes live.
  const icons = new Map();
  for (const path of [manifest.iconUrl, manifest.maskableIconUrl]) {
    icons.set(path, await readFile(join(__dirname, '../public', path)));
  }
  const server = createServer((request, response) => {
    const icon = icons.get(request.url);
    if (icon) response.writeHead(200, { 'Content-Type': 'image/png', Connection: 'close' }).end(icon);
    else response.writeHead(404).end();
  });

  try {
    await once(server.listen(0, '127.0.0.1'), 'listening');
    const origin = `http://127.0.0.1:${server.address().port}`;
    manifest.iconUrl = new URL(manifest.iconUrl, origin).href;
    manifest.maskableIconUrl = new URL(manifest.maskableIconUrl, origin).href;
    fetchUtils.setFetchEngine('node-fetch');
    const generator = new TwaGenerator();
    await generator.createTwaProject(targetDirectory, manifest, new ConsoleLog('TOEIC Vibe'));
  } finally {
    server.close();
  }
}

generateProject(process.argv[2], process.argv[3]).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
