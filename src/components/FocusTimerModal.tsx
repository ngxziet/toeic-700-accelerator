'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, Sparkles, CheckCircle2, Target } from 'lucide-react';
import { fireConfetti } from '../lib/confetti';
import { AudioService } from '../lib/audioService';

interface FocusTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Called with each newly completed whole minute of focused study. */
  onMinutesStudied?: (minutes: number) => void;
  todayMinutes?: number;
  goalMinutes?: number;
}

const DURATIONS = [25, 45, 60, 90];
const RING_RADIUS = 88;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const formatTime = (totalSeconds: number) => {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const FocusTimerModal: React.FC<FocusTimerModalProps> = ({
  isOpen,
  onClose,
  onMinutesStudied,
  todayMinutes = 0,
  goalMinutes = 60,
}) => {
  const [selectedMinutes, setSelectedMinutes] = useState<number>(60);
  const [timeLeft, setTimeLeft] = useState<number>(60 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Wall-clock based timing: stays accurate even when the tab is in the
  // background or the phone screen is locked (setInterval gets throttled).
  const endAtRef = useRef<number>(0);
  const loggedMinutesRef = useRef<number>(0);
  const onMinutesRef = useRef(onMinutesStudied);
  onMinutesRef.current = onMinutesStudied;

  const totalSeconds = selectedMinutes * 60;

  const resetTimer = (mins: number) => {
    setSelectedMinutes(mins);
    setTimeLeft(mins * 60);
    setIsRunning(false);
    setIsFinished(false);
    loggedMinutesRef.current = 0;
  };

  const toggleRunning = () => {
    if (isFinished) {
      resetTimer(selectedMinutes);
      return;
    }
    if (!isRunning) {
      endAtRef.current = Date.now() + timeLeft * 1000;
    } else {
      setTimeLeft(Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000)));
    }
    setIsRunning(r => !r);
  };

  useEffect(() => {
    if (!isRunning) return;
    let timer: number | undefined;

    const tick = () => {
      window.clearTimeout(timer);
      const remainingMs = Math.max(0, endAtRef.current - Date.now());
      const remaining = Math.ceil(remainingMs / 1000);
      setTimeLeft(remaining);

      // Log each newly completed whole minute
      const studiedMinutes = Math.floor((totalSeconds - remaining) / 60);
      const newMinutes = studiedMinutes - loggedMinutesRef.current;
      if (newMinutes > 0) {
        loggedMinutesRef.current = studiedMinutes;
        onMinutesRef.current?.(newMinutes);
      }

      if (remaining === 0) {
        setIsRunning(false);
        setIsFinished(true);
        AudioService.playCorrectSound();
        fireConfetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && document.hidden) {
          const options = { body: `Hoàn thành ${selectedMinutes} phút tập trung! 🎉` };
          const registration = navigator.serviceWorker?.getRegistration();
          void Promise.resolve(registration).then(worker => {
            if (worker) return worker.showNotification('TOEIC VIBE', options);
            new Notification('TOEIC VIBE', options);
          }).catch(() => {});
        }
        return;
      }

      // While the clock is hidden, wake up only to log the next full minute.
      const step = isOpen && !document.hidden ? 1000 : 60_000;
      timer = window.setTimeout(tick, remainingMs % step || step);
    };

    tick();
    // Re-sync immediately when the user comes back to the tab
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [isOpen, isRunning, totalSeconds, selectedMinutes]);

  // Show the countdown in the browser tab title while running
  useEffect(() => {
    if (!isRunning) return;
    const original = document.title;
    return () => {
      document.title = original;
    };
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) document.title = `⏱ ${formatTime(timeLeft)} • TOEIC VIBE`;
  }, [isRunning, timeLeft]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progress = totalSeconds > 0 ? (totalSeconds - timeLeft) / totalSeconds : 0;
  const goalPercent = Math.min(100, Math.round((todayMinutes / Math.max(1, goalMinutes)) * 100));

  const requestNotifications = () => {
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      void Notification.requestPermission();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Phòng tập trung"
    >
      <div
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
            <h3 className="font-bold text-sm sm:text-base">Phòng Tập Trung</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 text-center">
          {/* Today's goal progress */}
          <div className="flex items-center gap-3 p-3 mb-5 rounded-2xl bg-emerald-50 border border-emerald-100 text-left">
            <Target className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold text-emerald-900">
                <span>Hôm nay: {todayMinutes}/{goalMinutes} phút</span>
                <span>{goalPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-emerald-100 rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${goalPercent}%` }} />
              </div>
            </div>
          </div>

          {/* Duration Selector */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
            {DURATIONS.map((mins) => (
              <button
                key={mins}
                onClick={() => resetTimer(mins)}
                disabled={isRunning}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  selectedMinutes === mins
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300'
                }`}
              >
                {mins} Phút
              </button>
            ))}
          </div>

          {/* Timer Display with SVG progress ring */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto mb-5 sm:mb-6">
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="100" cy="100" r={RING_RADIUS} fill="none" stroke="#eef2ff" strokeWidth="12" />
              <circle
                cx="100"
                cy="100"
                r={RING_RADIUS}
                fill="none"
                stroke={isFinished ? '#10b981' : '#4f46e5'}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
                className="transition-[stroke-dashoffset] duration-1000 ease-linear"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {isFinished ? (
                <>
                  <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-500 mb-1" />
                  <span className="font-extrabold text-base sm:text-lg text-emerald-700">Hoàn Thành!</span>
                  <span className="text-[11px] sm:text-xs text-slate-500">+{selectedMinutes} phút học</span>
                </>
              ) : (
                <>
                  <span className="font-mono text-4xl sm:text-5xl font-black tracking-tight text-slate-900 tabular-nums">
                    {formatTime(timeLeft)}
                  </span>
                  <span className="text-[11px] sm:text-xs font-medium text-slate-500 mt-1.5">
                    {isRunning ? 'Đang tập trung...' : `Phiên ${selectedMinutes} phút`}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Advice */}
          <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl mb-5 sm:mb-6 text-left">
            <p className="text-[11px] sm:text-xs text-indigo-900 leading-relaxed font-medium">
              💡 <strong>Chiến thuật học 1-1.5h/ngày:</strong> 15 phút đầu rà soát Mẹo &amp; Từ vựng, 45 phút tiếp theo làm đề bấm giờ và 15 phút cuối ghi chép lại câu sai vào Sổ Tay.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => resetTimer(selectedMinutes)}
              className="p-3 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300 transition-colors"
              title="Đặt lại"
              aria-label="Đặt lại"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                requestNotifications();
                toggleRunning();
              }}
              className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 text-white ${
                isRunning ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  Tạm Dừng
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  {isFinished ? 'Phiên Mới' : timeLeft < totalSeconds ? 'Tiếp Tục' : 'Bắt Đầu Học'}
                </>
              )}
            </button>
          </div>
          <p className="mt-4 text-[10px] sm:text-[11px] text-slate-400">
            Có thể đóng cửa sổ này — đồng hồ vẫn chạy và thời gian được cộng vào thống kê hôm nay.
          </p>
        </div>
      </div>
    </div>
  );
};
