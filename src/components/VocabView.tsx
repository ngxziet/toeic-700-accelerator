'use client';

import React, { useState } from 'react';
import { 
  Layers, 
  Volume2, 
  RotateCw, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Shuffle, 
  Sparkles, 
  Bookmark,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VocabItem, UserProgress } from '../types/toeic';
import { HIGH_FREQUENCY_VOCAB } from '../data/vocabData';
import { AudioService } from '../lib/audioService';

interface VocabViewProps {
  userProgress: UserProgress;
  onToggleMastered: (vocabId: string) => void;
}

export const VocabView: React.FC<VocabViewProps> = ({
  userProgress,
  onToggleMastered,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const filteredVocab = selectedTopic === 'all'
    ? HIGH_FREQUENCY_VOCAB
    : HIGH_FREQUENCY_VOCAB.filter(v => v.topic === selectedTopic);

  const currentWord: VocabItem = filteredVocab[currentIndex] || filteredVocab[0];
  const isMastered = userProgress.masteredVocabIds.includes(currentWord?.id);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredVocab.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    const randomIndex = Math.floor(Math.random() * filteredVocab.length);
    setCurrentIndex(randomIndex);
  };

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentWord) {
      AudioService.speak(currentWord.word, { rate: 0.9 });
    }
  };

  const handleToggleMastered = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleMastered(currentWord.id);
    if (!isMastered) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const topics = [
    'all',
    'HR & Tuyển dụng',
    'Văn phòng & Công việc',
    'Tài chính & Ngân sách',
    'Vận chuyển & Kho bãi',
    'Du lịch & Dịch vụ',
    'Hợp đồng & Đàm phán',
  ];

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
              TỪ VỰNG ĐIỂM NÓNG 650+
            </span>
            <span className="text-xs text-slate-500 font-medium">Học theo Collocation chuẩn ETS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Flashcard Từ Vựng &amp; Cặp Từ Đồng Nghĩa Hay Gặp Nhất
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Học từ vựng trong ngữ cảnh câu văn TOEIC, đi kèm cụm collocation bắt buộc phải nhớ.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-slate-200 shadow-sm self-start md:self-auto">
          <div className="text-right">
            <span className="text-[11px] font-semibold text-slate-500 block">Đã Thành Thục</span>
            <span className="text-sm font-black text-indigo-600">
              {userProgress.masteredVocabIds.length} / {HIGH_FREQUENCY_VOCAB.length} Từ
            </span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Bookmark className="w-5 h-5 fill-indigo-100" />
          </div>
        </div>
      </div>

      {/* Topics Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelectedTopic(t);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3.5 py-1.5 text-xs font-bold whitespace-nowrap rounded-xl transition-all ${
              selectedTopic === t
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {t === 'all' ? 'Tất Cả Chủ Đề' : t}
          </button>
        ))}
      </div>

      {/* Flashcard Component */}
      <div className="max-w-xl mx-auto space-y-6">
        <div 
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative w-full h-[380px] sm:h-[400px] rounded-3xl bg-white border border-slate-200 shadow-xl p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-indigo-300"
        >
          {/* Card Top Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded bg-indigo-100 text-indigo-700">
                {currentWord?.topic}
              </span>
              <span className="text-[10px] font-bold text-slate-400">
                {currentWord?.frequency}
              </span>
            </div>

            <button
              onClick={handleToggleMastered}
              className={`p-2 rounded-xl transition-all ${
                isMastered ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400 hover:text-slate-600'
              }`}
              title={isMastered ? 'Đã thành thục' : 'Đánh dấu đã thuộc'}
            >
              <Check className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

          {/* Card Center Content */}
          {!isFlipped ? (
            /* Front of Card */
            <div className="text-center space-y-4 my-auto">
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {currentWord?.word}
                </h2>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className="text-xs font-mono font-medium text-slate-500">{currentWord?.phonetic}</span>
                  <span className="text-[11px] font-bold uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {currentWord?.partOfSpeech}
                  </span>
                  <button
                    onClick={handlePlayAudio}
                    className="p-1 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                    title="Phát âm tiếng Anh"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 max-w-sm mx-auto">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  TOEIC Collocation Vàng:
                </span>
                <p className="font-bold text-xs text-indigo-900">
                  {currentWord?.toeicCollocation}
                </p>
              </div>

              <p className="text-xs text-slate-400 font-medium pt-2">
                (Chạm vào thẻ để lật xem nghĩa &amp; ví dụ câu thi thật)
              </p>
            </div>
          ) : (
            /* Back of Card */
            <div className="space-y-4 my-auto text-left animate-fadeIn">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block mb-1">
                  Ý NGHĨA TIẾNG VIỆT
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  {currentWord?.meaning}
                </h3>
              </div>

              <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl space-y-2">
                <span className="text-[10px] font-extrabold uppercase text-indigo-700 block">
                  VÍ DỤ ĐỀ THI THẬT ETS
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                  "{currentWord?.exampleSentence}"
                </p>
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  → {currentWord?.exampleTranslation}
                </p>
              </div>
            </div>
          )}

          {/* Card Bottom Counter */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
            <span>Thẻ {currentIndex + 1} / {filteredVocab.length}</span>
            <span className="flex items-center gap-1 font-semibold text-indigo-600">
              <RotateCw className="w-3.5 h-3.5" />
              Lật thẻ
            </span>
          </div>
        </div>

        {/* Card Controls */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={handlePrev}
            className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Từ Trước</span>
          </button>

          <button
            onClick={handleShuffle}
            className="p-2.5 bg-white border border-slate-200 text-slate-600 hover:text-slate-900 rounded-xl transition-all shadow-sm"
            title="Xáo trộn ngẫu nhiên"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            <span>Từ Tiếp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
