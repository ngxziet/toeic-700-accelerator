'use client';

import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, Volume2, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AudioService } from '../lib/audioService';

interface FocusTimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSessionComplete?: (minutes: number) => void;
}

export const FocusTimerModal: React.FC<FocusTimerModalProps> = ({
  isOpen,
  onClose,
  onSessionComplete,
}) => {
  const [selectedMinutes, setSelectedMinutes] = useState<number>(60);
  const [timeLeft, setTimeLeft] = useState<number>(60 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  useEffect(() => {
    setTimeLeft(selectedMinutes * 60);
    setIsRunning(false);
    setIsFinished(false);
  }, [selectedMinutes]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      setIsRunning(false);
      setIsFinished(true);
      AudioService.playCorrectSound();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      if (onSessionComplete) {
        onSessionComplete(selectedMinutes);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, selectedMinutes, onSessionComplete]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progressPercent = ((selectedMinutes * 60 - timeLeft) / (selectedMinutes * 60)) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
            <h3 className="font-bold text-sm sm:text-base">Phòng Tập Trung: TOEIC 60-90 Phút</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 text-center">
          {/* Duration Selector */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
            {[45, 60, 75, 90].map((mins) => (
              <button
                key={mins}
                onClick={() => {
                  setSelectedMinutes(mins);
                  setTimeLeft(mins * 60);
                  setIsRunning(false);
                  setIsFinished(false);
                }}
                className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                  selectedMinutes === mins
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300'
                }`}
              >
                {mins} Phút
              </button>
            ))}
          </div>

          {/* Timer Display */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 mx-auto mb-5 sm:mb-6 flex flex-col items-center justify-center rounded-full bg-slate-50 border-4 border-indigo-100 shadow-inner">
            {/* Circular progress bar indicator */}
            <div 
              className="absolute inset-0 rounded-full border-4 border-indigo-600 transition-all duration-1000"
              style={{
                clipPath: `polygon(50% 50%, -50% -50%, ${progressPercent}% 0%, 100% 100%)`,
                opacity: 0.15
              }}
            />

            {isFinished ? (
              <div className="flex flex-col items-center animate-bounce">
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-500 mb-1" />
                <span className="font-extrabold text-base sm:text-lg text-emerald-700">Hoàn Thành!</span>
                <span className="text-[11px] sm:text-xs text-slate-500">Duy trì thói quen học tập!</span>
              </div>
            ) : (
              <>
                <span className="font-mono text-4xl sm:text-5xl font-black tracking-tight text-slate-900">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-slate-500 mt-1.5 sm:mt-2 flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5 text-indigo-500" />
                  Mục tiêu: {selectedMinutes} phút
                </span>
              </>
            )}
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
              onClick={() => {
                setTimeLeft(selectedMinutes * 60);
                setIsRunning(false);
                setIsFinished(false);
              }}
              className="p-3 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300 transition-colors"
              title="Đặt lại"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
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
                  Bắt Đầu Học
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
