'use client';

import { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';

interface PracticeClockProps {
  startedAt: number | null;
  limitSeconds: number | null;
  finishedSeconds: number | null;
  onExpire: () => void;
}

export function PracticeClock({ startedAt, limitSeconds, finishedSeconds, onExpire }: PracticeClockProps) {
  const [elapsed, setElapsed] = useState(0);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (startedAt === null || finishedSeconds !== null) return;
    let timer: number | undefined;

    const tick = () => {
      window.clearTimeout(timer);
      const elapsedMs = Math.max(0, Date.now() - startedAt);
      const remainingMs = limitSeconds === null ? null : limitSeconds * 1000 - elapsedMs;
      if (remainingMs !== null && remainingMs <= 0) {
        onExpireRef.current();
        return;
      }

      if (document.hidden) {
        if (remainingMs !== null) timer = window.setTimeout(tick, remainingMs);
      } else {
        setElapsed(Math.floor(elapsedMs / 1000));
        timer = window.setTimeout(tick, 1000 - (elapsedMs % 1000));
      }
    };

    tick();
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [startedAt, limitSeconds, finishedSeconds]);

  const timeSpent = finishedSeconds ?? elapsed;
  const remaining = limitSeconds === null ? null : Math.max(0, limitSeconds - timeSpent);
  const seconds = remaining ?? timeSpent;
  const hours = Math.floor(seconds / 3600);
  const minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const remainder = String(seconds % 60).padStart(2, '0');

  return (
    <div
      className={`flex items-center gap-1 px-2.5 py-1.5 text-white rounded-xl text-xs font-mono font-bold ${
        remaining !== null && remaining <= 300 ? 'bg-rose-600' : 'bg-slate-900'
      }`}
      title={remaining === null ? 'Thời gian đã làm' : 'Thời gian còn lại — hết giờ bài sẽ tự nộp'}
    >
      <Clock className="w-3 h-3 text-indigo-200" />
      <span>{hours > 0 ? `${hours}:` : ''}{minutes}:{remainder}</span>
    </div>
  );
}
