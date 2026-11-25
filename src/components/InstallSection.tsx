'use client';

import { useId, useState } from 'react';
import { Download, Share, Smartphone } from 'lucide-react';
import { isAndroid, promptInstall, useInstallState } from '../lib/pwaInstall';

export function AndroidDownload() {
  const install = useInstallState();
  if (install === 'unsupported' || install === 'installed' || !isAndroid()) return null;

  return (
    <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 px-3 py-2">
      <div className="flex min-w-0 items-center gap-2 text-sm font-bold text-slate-800">
        <Smartphone className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
        TOEIC Vibe trên Android
      </div>
      <a
        href="/downloads/toeic-vibe.apk"
        download
        className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-xs font-bold text-white hover:bg-indigo-700"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Tải APK
      </a>
    </div>
  );
}

export function InstallSection() {
  const install = useInstallState();
  const helpId = useId();
  const [showHelp, setShowHelp] = useState(false);
  const [prompting, setPrompting] = useState(false);

  if (install === 'installed') {
    return (
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
        <Smartphone className="h-4 w-4 text-emerald-600" aria-hidden="true" />
        Bạn đang dùng bản app đã cài trên thiết bị này.
      </div>
    );
  }

  const canPrompt = install === 'available';
  const showInstructions = install === 'unsupported' || (showHelp && !canPrompt);

  const handleInstall = async () => {
    if (!canPrompt) {
      setShowHelp(value => !value);
      return;
    }

    setPrompting(true);
    const accepted = await promptInstall();
    setPrompting(false);
    setShowHelp(!accepted);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 text-sm font-bold text-slate-800">
          <Smartphone className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
          Cài app lên thiết bị này
        </div>
        {install !== 'unsupported' && (
          <button
            type="button"
            onClick={handleInstall}
            disabled={prompting}
            aria-expanded={canPrompt ? undefined : showHelp}
            aria-controls={!canPrompt && showHelp ? helpId : undefined}
            className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-3 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {install === 'ios' ? 'Hướng dẫn' : 'Cài app'}
          </button>
        )}
      </div>
      {showInstructions && (
        <p id={helpId} className="mt-2 text-xs leading-relaxed text-slate-700">
          {install === 'android' ? (
            <>Mở trang này trong <strong>Chrome</strong>. Vào menu <strong>⋮</strong>, chọn <strong>Cài đặt và tạo lối tắt</strong> hoặc <strong>Thêm vào màn hình chính</strong>, rồi bấm <strong>Cài đặt</strong>.</>
          ) : install === 'ios' ? (
            <>Trong Safari, bấm <Share className="inline h-3.5 w-3.5" aria-hidden="true" /> <strong>Chia sẻ</strong>, chọn <strong>Thêm vào MH chính</strong>, rồi bấm <strong>Thêm</strong>.</>
          ) : (
            <>Mở bằng Chrome hoặc Edge và chọn <strong>Cài đặt ứng dụng</strong> trong menu trình duyệt.</>
          )}
        </p>
      )}
    </section>
  );
}
