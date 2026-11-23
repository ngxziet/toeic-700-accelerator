'use client';

import React, { useState, useMemo, useEffect } from 'react';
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
  Check,
  Plus,
  Trash2,
  Download,
  Upload,
  Search,
  Star,
  BookOpen,
  HelpCircle,
  X,
  VolumeX,
  FileText,
  Zap,
  Repeat
} from 'lucide-react';
import { fireConfetti } from '../lib/confetti';
import { VocabItem, UserProgress, VocabTopic, VocabLevel } from '../types/toeic';
import { HIGH_FREQUENCY_VOCAB } from '../data/vocabData';
import { AudioService, SPEECH_ERROR_MESSAGES } from '../lib/audioService';

const LEVEL_LABELS: Record<VocabLevel, { label: string; short: string; cls: string }> = {
  basic: { label: 'Cơ bản (450+)', short: 'Cơ bản', cls: 'bg-emerald-100 text-emerald-700' },
  intermediate: { label: 'Trung cấp (600+)', short: 'Trung cấp', cls: 'bg-amber-100 text-amber-800' },
  advanced: { label: 'Nâng cao (750+)', short: 'Nâng cao', cls: 'bg-rose-100 text-rose-700' },
};

interface VocabViewProps {
  userProgress: UserProgress;
  onToggleMastered: (vocabId: string) => void;
  onToggleBookmark: (vocabId: string) => void;
  onAddCustomVocab: (item: Omit<VocabItem, 'id' | 'isCustom' | 'createdAt'>) => void;
  onDeleteCustomVocab: (vocabId: string) => void;
  onSetSRSStatus: (vocabId: string, status: 'learning' | 'review' | 'mastered') => void;
  onImportBackup: (jsonStr: string) => void;
  /** When set, only these words are shown (e.g. one roadmap day), with the filters hidden. */
  focusIds?: string[];
  focusLabel?: string;
  onClearFocus?: () => void;
}

export const VocabView: React.FC<VocabViewProps> = ({
  userProgress,
  onToggleMastered,
  onToggleBookmark,
  onAddCustomVocab,
  onDeleteCustomVocab,
  onSetSRSStatus,
  onImportBackup,
  focusIds,
  focusLabel,
  onClearFocus,
}) => {
  // Main view state
  const [activeTab, setActiveTab] = useState<'all' | 'bookmarked' | 'custom' | 'review' | 'mastered'>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<VocabLevel | 'all'>('all');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [autoPronounce, setAutoPronounce] = useState<boolean>(false);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState<boolean>(false);
  const [backupJSONInput, setBackupJSONInput] = useState<string>('');
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  // New Word Form State
  const [newWord, setNewWord] = useState('');
  const [newPhonetic, setNewPhonetic] = useState('');
  const [newPos, setNewPos] = useState<'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'collocation'>('noun');
  const [newMeaning, setNewMeaning] = useState('');
  const [newCollocation, setNewCollocation] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newTranslation, setNewTranslation] = useState('');
  const [newTopic, setNewTopic] = useState<VocabTopic>('Từ Vựng Tự Lưu');

  // Combine built-in high-frequency vocab + user custom saved vocab
  const allVocabList: VocabItem[] = useMemo(() => {
    const custom = userProgress.customVocabList || [];
    return [...custom, ...HIGH_FREQUENCY_VOCAB];
  }, [userProgress.customVocabList]);

  const isFocused = !!focusIds && focusIds.length > 0;
  const focusList = useMemo(() => {
    if (!focusIds) return [];
    const byId = new Map(allVocabList.map(v => [v.id, v]));
    return focusIds.map(id => byId.get(id)).filter((v): v is VocabItem => !!v);
  }, [focusIds, allVocabList]);
  const focusMastered = focusList.filter(v => userProgress.masteredVocabIds?.includes(v.id)).length;

  // Start a focused set from its first card.
  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [focusIds]);

  // Filter list based on active tab, topic and search
  const filteredVocab = useMemo(() => {
    if (isFocused) return focusList;
    return allVocabList.filter((item) => {
      // Tab filter
      if (activeTab === 'bookmarked') {
        if (!userProgress.bookmarkedVocabIds?.includes(item.id)) return false;
      } else if (activeTab === 'custom') {
        if (!item.isCustom) return false;
      } else if (activeTab === 'review') {
        const status = userProgress.vocabSRSStatus?.[item.id];
        if (status !== 'review') return false;
      } else if (activeTab === 'mastered') {
        if (!userProgress.masteredVocabIds?.includes(item.id)) return false;
      }

      // Topic filter
      if (selectedTopic !== 'all' && item.topic !== selectedTopic) {
        return false;
      }

      // Level filter (custom words have no level and only show under "all")
      if (selectedLevel !== 'all' && item.level !== selectedLevel) {
        return false;
      }

      // Search filter
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchWord = item.word.toLowerCase().includes(query);
        const matchMeaning = item.meaning.toLowerCase().includes(query);
        const matchCollocation = item.toeicCollocation?.toLowerCase().includes(query);
        const matchGrammar = item.grammar?.some(g => g.toLowerCase().includes(query));
        if (!matchWord && !matchMeaning && !matchCollocation && !matchGrammar) return false;
      }

      return true;
    });
  }, [allVocabList, activeTab, selectedTopic, selectedLevel, searchTerm, userProgress, isFocused, focusList]);

  // Keep the index valid when the list shrinks (e.g. marking a word mastered inside the
  // "Cần Ôn" tab removes it) — otherwise the counter showed things like "Thẻ 5 / 4".
  useEffect(() => {
    if (filteredVocab.length > 0 && currentIndex >= filteredVocab.length) {
      setCurrentIndex(filteredVocab.length - 1);
    }
  }, [filteredVocab.length, currentIndex]);

  useEffect(() => () => AudioService.stop(), []);

  const speakText = (text: string, rate = 0.9) => {
    setSpeechError(null);
    AudioService.speak(text, { rate, onError: kind => setSpeechError(SPEECH_ERROR_MESSAGES[kind]) });
  };

  const currentWord: VocabItem = filteredVocab[currentIndex] || filteredVocab[0];
  const isMastered = userProgress.masteredVocabIds?.includes(currentWord?.id);
  const isBookmarked = userProgress.bookmarkedVocabIds?.includes(currentWord?.id);
  const srsStatus = userProgress.vocabSRSStatus?.[currentWord?.id] || 'learning';

  // Navigation handlers
  const handleNext = () => {
    setIsFlipped(false);
    const nextIdx = (currentIndex + 1) % filteredVocab.length;
    setCurrentIndex(nextIdx);
    if (autoPronounce && filteredVocab[nextIdx]) {
      speakText(filteredVocab[nextIdx].word);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    const prevIdx = (currentIndex - 1 + filteredVocab.length) % filteredVocab.length;
    setCurrentIndex(prevIdx);
    if (autoPronounce && filteredVocab[prevIdx]) {
      speakText(filteredVocab[prevIdx].word);
    }
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    const randomIndex = Math.floor(Math.random() * filteredVocab.length);
    setCurrentIndex(randomIndex);
    if (autoPronounce && filteredVocab[randomIndex]) {
      speakText(filteredVocab[randomIndex].word);
    }
  };

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentWord) {
      speakText(currentWord.word);
    }
  };

  // Desktop shortcuts: Space/Enter flip, ←/→ navigate, P pronounce. A ref keeps the
  // listener stable while always calling the latest handlers.
  const shortcutRef = React.useRef<(e: KeyboardEvent) => void>(() => {});
  shortcutRef.current = (e: KeyboardEvent) => {
    if (isAddModalOpen || isBackupModalOpen || filteredVocab.length === 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName))) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      setIsFlipped(f => !f);
    } else if (e.key === 'ArrowRight') {
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key.toLowerCase() === 'p' && currentWord) {
      speakText(currentWord.word);
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => shortcutRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentWord) {
      onToggleBookmark(currentWord.id);
    }
  };

  const handleSetSRS = (status: 'review' | 'mastered') => {
    if (!currentWord) return;
    onSetSRSStatus(currentWord.id, status);
    if (status === 'mastered') {
      fireConfetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
    handleNext();
  };

  const handleCreateCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;

    onAddCustomVocab({
      word: newWord.trim(),
      phonetic: newPhonetic.trim() || '/.../',
      partOfSpeech: newPos,
      meaning: newMeaning.trim(),
      toeicCollocation: newCollocation.trim() || newWord.trim(),
      exampleSentence: newExample.trim() || `The company emphasized the importance of ${newWord.trim()}.`,
      exampleTranslation: newTranslation.trim() || `Công ty nhấn mạnh tầm quan trọng của việc này.`,
      frequency: 'Từ Khóa Ghi Điểm 650+',
      topic: newTopic
    });

    // Reset form
    setNewWord('');
    setNewPhonetic('');
    setNewMeaning('');
    setNewCollocation('');
    setNewExample('');
    setNewTranslation('');
    setIsAddModalOpen(false);

    fireConfetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 }
    });
  };

  const handleExportJSON = async () => {
    const rawData = JSON.stringify(userProgress, null, 2);
    try {
      await navigator.clipboard.writeText(rawData);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    } catch {
      alert('Trình duyệt không cho phép sao chép. Hãy dùng nút "Tải File Sao Lưu" bên dưới.');
    }
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([JSON.stringify(userProgress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `toeic-vibe-backup-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const importFromText = (text: string) => {
    if (!confirm('Khôi phục sẽ GHI ĐÈ toàn bộ tiến độ hiện tại trên máy này. Tiếp tục?')) return;
    try {
      onImportBackup(text);
      setIsBackupModalOpen(false);
      setBackupJSONInput('');
      fireConfetti({ particleCount: 70, spread: 60 });
    } catch {
      alert('Dữ liệu sao lưu không hợp lệ!');
    }
  };

  const handleImportSubmit = () => importFromText(backupJSONInput);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('File quá lớn (tối đa 5MB).');
      return;
    }
    file.text().then(importFromText).catch(() => alert('Không đọc được file.'));
  };

  // Derived from the data so new topics show up automatically; custom-word topic last.
  const topicsList = [
    'all',
    ...Array.from(new Set(HIGH_FREQUENCY_VOCAB.map(v => v.topic))),
    'Từ Vựng Tự Lưu',
  ];

  return (
    <div className="space-y-5 sm:space-y-8 pb-16">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="hidden sm:flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-md">
              KHO TỪ VỰNG THỰC CHIẾN 600 - 700+
            </span>
            <span className="text-xs text-slate-500 font-medium">Lưu trữ &amp; Học Offline Mọi Lúc Mọi Nơi</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            Card Từ Vựng &amp; Cặp Collocation Tần Suất Cao
          </h1>
          <p className="hidden sm:block text-xs sm:text-sm text-slate-500 mt-1">
            Học từ vựng theo cụm Collocation và câu thi thật ETS. Tự động lưu vết tiến độ vào máy của bạn để ôn tập bất cứ khi nào.
          </p>
        </div>

        {/* Action Buttons: Add Word & Backup */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Thêm Từ Của Bạn</span>
          </button>

          <button
            onClick={() => setIsBackupModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl transition-all shadow-sm"
            title="Đồng bộ & sao lưu dữ liệu mọi lúc mọi nơi"
          >
            <Download className="w-4 h-4 text-indigo-500" />
            <span>Sao Lưu / Đồng Bộ</span>
          </button>
        </div>
      </div>

      {isFocused && (
        <div className="max-w-xl mx-auto w-full p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-indigo-900">Đang học {focusList.length} từ · {focusLabel}</p>
            <p className="text-[11px] text-indigo-700 font-semibold">
              Đã thuộc {focusMastered}/{focusList.length} — lật thẻ, rồi bấm “Đã Thành Thục” khi nhớ được từ.
            </p>
          </div>
          <button
            onClick={onClearFocus}
            className="shrink-0 px-3 py-2 text-xs font-bold rounded-xl bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-100"
          >
            Toàn bộ kho từ
          </button>
        </div>
      )}

      {!isFocused && (<>
      {/* Navigation Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: 'all', label: `Tất Cả (${allVocabList.length})` },
            { id: 'bookmarked', label: `Đã Đánh Dấu ⭐ (${userProgress.bookmarkedVocabIds?.length || 0})` },
            { id: 'custom', label: `Từ Của Tôi (${userProgress.customVocabList?.length || 0})` },
            { id: 'review', label: `Cần Ôn Gấp 🔄` },
            { id: 'mastered', label: `Đã Thuộc ✓ (${userProgress.masteredVocabIds?.length || 0})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3.5 py-2 text-xs font-bold whitespace-nowrap rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Auto Pronounce Toggle */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentIndex(0);
              }}
              placeholder="Tra từ, nghĩa, collocation..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <button
            onClick={() => setAutoPronounce(!autoPronounce)}
            className={`p-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              autoPronounce 
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700' 
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
            }`}
            title="Tự động phát âm thanh khi chuyển thẻ"
          >
            {autoPronounce ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">Tự Động Đọc</span>
          </button>
        </div>
      </div>

      {/* Topics Filter Sub-bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {topicsList.map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelectedTopic(t);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-xl transition-all ${
              selectedTopic === t
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {t === 'all' ? 'Tất Cả Chủ Đề' : t}
          </button>
        ))}
      </div>

      {/* Level Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mt-2 sm:-mt-4">
        <span className="text-[11px] font-bold text-slate-500 shrink-0">Cấp độ:</span>
        {(['all', 'basic', 'intermediate', 'advanced'] as const).map(lv => {
          const count = lv === 'all' ? HIGH_FREQUENCY_VOCAB.length : HIGH_FREQUENCY_VOCAB.filter(v => v.level === lv).length;
          return (
            <button
              key={lv}
              onClick={() => {
                setSelectedLevel(lv);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-xl transition-all ${
                selectedLevel === lv
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {lv === 'all' ? 'Tất cả' : LEVEL_LABELS[lv].label} · {count}
            </button>
          );
        })}
      </div>

      </>)}

      {speechError && (
        <div role="alert" className="max-w-xl mx-auto p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
          🔇 {speechError}
        </div>
      )}

      {/* Main Flashcard Component */}
      {filteredVocab.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-inner">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-lg text-slate-900">Không Tìm Thấy Từ Vựng Phù Hợp</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Thư mục này hiện chưa có từ vựng nào hoặc từ khóa tìm kiếm không khớp. Hãy thêm từ mới bằng nút "Thêm Từ Của Bạn" ở trên nhé!
          </p>
        </div>
      ) : (
        <div className="max-w-xl mx-auto space-y-6">
          {/* Card Outer */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative w-full min-h-[360px] sm:min-h-[420px] rounded-3xl bg-white border border-slate-200 shadow-xl p-5 sm:p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-indigo-300 select-none"
          >
            {/* Top Bar of Card */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded bg-indigo-100 text-indigo-700">
                  {currentWord?.topic}
                </span>
                {currentWord?.level && (
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded whitespace-nowrap ${LEVEL_LABELS[currentWord.level].cls}`}>
                    {LEVEL_LABELS[currentWord.level].short}
                  </span>
                )}
                {currentWord?.isCustom ? (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-purple-100 text-purple-700">
                    Từ Do Bạn Lưu
                  </span>
                ) : (
                  <span className={`text-[10px] font-bold text-slate-400 ${currentWord?.level ? 'hidden sm:inline' : ''}`}>
                    {currentWord?.frequency}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {/* Bookmark Star */}
                <button
                  onClick={handleBookmarkClick}
                  className={`p-2 rounded-xl transition-all ${
                    isBookmarked ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400 hover:text-amber-500'
                  }`}
                  title={isBookmarked ? 'Đã đánh dấu sao' : 'Lưu vào mục yêu thích'}
                >
                  <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
                </button>

                {/* Delete if custom word */}
                {currentWord?.isCustom && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Bạn có chắc muốn xóa từ "${currentWord.word}" khỏi kho lưu trữ?`)) {
                        onDeleteCustomVocab(currentWord.id);
                      }
                    }}
                    className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:text-rose-600 transition-colors"
                    title="Xóa từ này"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Front of Card */}
            {!isFlipped ? (
              <div className="text-center space-y-4 my-auto">
                <div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight break-words">
                    {currentWord?.word}
                  </h2>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-xs font-mono font-medium text-slate-500">{currentWord?.phonetic}</span>
                    <span className="text-[11px] font-bold uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {currentWord?.partOfSpeech}
                    </span>
                    <button
                      onClick={handlePlayAudio}
                      className="p-1.5 rounded-full text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                      title="Phát âm tiếng Anh chuẩn"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 max-w-sm mx-auto">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    TOEIC Collocation Vàng (Đi Liền Ăn Điểm):
                  </span>
                  <p className="font-bold text-xs text-indigo-900">
                    {currentWord?.toeicCollocation}
                  </p>
                </div>

                <p className="text-xs text-slate-400 font-medium pt-1">
                  (Chạm vào thẻ để lật xem nghĩa, ngữ pháp &amp; câu thi thật<span className="hidden sm:inline"> · phím Space lật, ← → chuyển thẻ, P nghe</span>)
                </p>
              </div>
            ) : (
              /* Back of Card */
              <div className="space-y-4 my-auto text-left animate-fadeIn">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-base sm:text-lg font-black text-indigo-700 break-words">{currentWord?.word}</span>
                    <span className="text-[11px] font-mono text-slate-400">{currentWord?.phonetic}</span>
                    <button
                      onClick={handlePlayAudio}
                      className="p-1 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-slate-100"
                      title="Nghe phát âm"
                      aria-label="Nghe phát âm"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block mb-1">
                    Ý NGHĨA TIẾNG VIỆT
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    {currentWord?.meaning}
                  </h3>
                </div>

                {currentWord?.synonyms && currentWord.synonyms.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-bold text-slate-400">Từ đồng nghĩa (Paraphrase):</span>
                    {currentWord.synonyms.map((syn, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-sky-50 text-sky-700 border border-sky-100 rounded text-[11px] font-semibold">
                        = {syn}
                      </span>
                    ))}
                  </div>
                )}

                {currentWord?.grammar && currentWord.grammar.length > 0 && (
                  <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase text-amber-800 block">
                      CẤU TRÚC NGỮ PHÁP
                    </span>
                    <ul className="space-y-1">
                      {currentWord.grammar.map((g, idx) => (
                        <li key={idx} className="text-xs text-slate-800 font-semibold leading-relaxed flex gap-1.5">
                          <span className="text-amber-600 shrink-0">▸</span>
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                    {currentWord.wordFamily && (
                      <p className="text-[11px] text-slate-600 pt-1 border-t border-amber-200/70">
                        <span className="font-bold text-amber-800">Họ từ: </span>
                        {currentWord.wordFamily}
                      </p>
                    )}
                  </div>
                )}

                <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase text-indigo-700 block">
                      VÍ DỤ ĐỀ THI THẬT ETS
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (currentWord) speakText(currentWord.exampleSentence, 0.95);
                      }}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 text-[10px] font-bold hover:bg-indigo-100"
                      title="Nghe câu ví dụ"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      Nghe câu
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                    "{currentWord?.exampleSentence}"
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    → {currentWord?.exampleTranslation}
                  </p>
                </div>

                {/* SRS Quick Status Selector */}
                <div 
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center justify-between gap-2 pt-2"
                >
                  <button
                    onClick={() => handleSetSRS('review')}
                    className="flex-1 py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>Cần Ôn Lại</span>
                  </button>

                  <button
                    onClick={() => handleSetSRS('mastered')}
                    className="flex-1 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold transition-all flex items-center justify-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Đã Thành Thục</span>
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Counter */}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
              <span>Thẻ {currentIndex + 1} / {filteredVocab.length}</span>
              <span className="flex items-center gap-1 font-semibold text-indigo-600">
                <RotateCw className="w-3.5 h-3.5" />
                Lật thẻ
              </span>
            </div>
          </div>

          {/* Navigation Controls */}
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
      )}

      {/* ========================================================= */}
      {/* MODAL 1: THÊM TỪ VỰNG MỚI VÀO KHO LƯU TRỮ OFFLINE          */}
      {/* ========================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-sm sm:text-base">Lưu Từ Vựng Mới Vào Kho Cá Nhân</h3>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomWord} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Từ Tiếng Anh *</label>
                  <input
                    type="text"
                    required
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    placeholder="ví dụ: expedite"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Phiên Âm</label>
                  <input
                    type="text"
                    value={newPhonetic}
                    onChange={(e) => setNewPhonetic(e.target.value)}
                    placeholder="ví dụ: /ˈek.spə.daɪt/"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Loại Từ</label>
                  <select
                    value={newPos}
                    onChange={(e) => setNewPos(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    <option value="verb">Động từ (Verb)</option>
                    <option value="noun">Danh từ (Noun)</option>
                    <option value="adjective">Tính từ (Adjective)</option>
                    <option value="adverb">Trạng từ (Adverb)</option>
                    <option value="collocation">Cụm từ Collocation</option>
                    <option value="phrase">Cụm diễn đạt (Phrase)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Chủ Đề</label>
                  <select
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  >
                    {topicsList.filter(t => t !== 'all').map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Ý Nghĩa Tiếng Việt *</label>
                <input
                  type="text"
                  required
                  value={newMeaning}
                  onChange={(e) => setNewMeaning(e.target.value)}
                  placeholder="ví dụ: xúc tiến, đẩy nhanh tiến độ giao hàng"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Cụm Collocation Ăn Điểm</label>
                <input
                  type="text"
                  value={newCollocation}
                  onChange={(e) => setNewCollocation(e.target.value)}
                  placeholder="ví dụ: expedite the shipment / expedite the process"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Câu Ví Dụ Thực Tế</label>
                <textarea
                  rows={2}
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  placeholder="ví dụ: We paid extra shipping fees to expedite the delivery of urgent medical supplies."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Dịch Nghĩa Câu Ví Dụ</label>
                <input
                  type="text"
                  value={newTranslation}
                  onChange={(e) => setNewTranslation(e.target.value)}
                  placeholder="ví dụ: Chúng tôi đã trả thêm phí để đẩy nhanh tiến độ giao vật tư y tế khẩn cấp."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
                >
                  Lưu Vào Máy Của Bạn
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: SAO LƯU & ĐỒNG BỘ DỮ LIỆU MỌI LÚC MỌI NƠI         */}
      {/* ========================================================= */}
      {isBackupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden space-y-4 p-6 sm:p-7">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-slate-900 text-base">Đồng Bộ &amp; Sao Lưu Mọi Lúc Mọi Nơi</h3>
              </div>
              <button 
                onClick={() => setIsBackupModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Toàn bộ từ vựng cá nhân, câu hỏi đã làm và sổ tay câu sai được lưu an toàn trong trình duyệt của bạn. Bạn có thể sao chép mã sao lưu để chuyển sang điện thoại hoặc máy tính khác bất cứ lúc nào!
            </p>

            {/* Export Section */}
            <div className="p-4 bg-indigo-50/70 rounded-2xl border border-indigo-100 space-y-2">
              <span className="text-xs font-bold text-indigo-900 block">1. Xuất Dữ Liệu Hiện Tại (Export)</span>
              <button
                onClick={handleExportJSON}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                {copySuccess ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Đã Sao Chép Mã Sao Lưu Vào Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Sao Chép Dữ Liệu Sao Lưu (JSON)</span>
                  </>
                )}
              </button>
              <button
                onClick={handleDownloadBackup}
                className="w-full py-2.5 bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Tải File Sao Lưu (.json)</span>
              </button>
            </div>

            {/* Import Section */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-slate-900 block">2. Nhập Dữ Liệu Từ Máy Khác (Import)</span>
              <label className="w-full py-2.5 bg-white hover:bg-slate-100 text-slate-700 border border-dashed border-slate-300 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Chọn File Sao Lưu (.json)</span>
                <input type="file" accept="application/json,.json" onChange={handleImportFile} className="sr-only" />
              </label>
              <p className="text-[10px] text-slate-400 text-center">hoặc dán mã sao lưu</p>
              <textarea
                rows={3}
                value={backupJSONInput}
                onChange={(e) => setBackupJSONInput(e.target.value)}
                placeholder="Dán mã sao lưu JSON vào đây..."
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <button
                disabled={!backupJSONInput.trim()}
                onClick={handleImportSubmit}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                <span>Khôi Phục Dữ Liệu</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
