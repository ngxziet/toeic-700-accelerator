'use client';

import React, { useEffect, useState } from 'react';
import {
  X, Mail, Lock, Eye, EyeOff, User as UserIcon, Cloud, CloudOff, RefreshCw, LogOut,
  Trash2, CheckCircle2, AlertTriangle, Smartphone, Download, Share, KeyRound, Pencil, Loader2,
} from 'lucide-react';
import {
  useCloud, isCloudConfigured, syncNow, signInWithPassword, signUpWithPassword, sendMagicLink,
  signInWithGoogle, sendPasswordReset, updatePassword, updateDisplayName, signOut, deleteAccount,
  UnsyncedChangesError, CloudState,
} from '../lib/cloudSync';
import { useInstallState, promptInstall } from '../lib/pwaInstall';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthTab = 'login' | 'signup' | 'magic';
type Feedback = { type: 'error' | 'info'; text: string } | null;

const inputClass =
  'w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400';

const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" className="w-4 h-4" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const FeedbackBox = ({ feedback }: { feedback: Feedback }) =>
  feedback ? (
    <div
      role={feedback.type === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2 p-3 rounded-xl text-xs font-medium leading-relaxed ${
        feedback.type === 'error'
          ? 'bg-rose-50 border border-rose-200 text-rose-800'
          : 'bg-emerald-50 border border-emerald-200 text-emerald-800'
      }`}
    >
      {feedback.type === 'error' ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
      <span>{feedback.text}</span>
    </div>
  ) : null;

const formatRelative = (ts: number | null) => {
  if (!ts) return 'chưa đồng bộ';
  const diff = Math.round((Date.now() - ts) / 1000);
  if (diff < 10) return 'vừa xong';
  if (diff < 60) return `${diff} giây trước`;
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  return new Date(ts).toLocaleString('vi-VN');
};

export const SyncBadge = ({ cloud, compact = false }: { cloud: CloudState; compact?: boolean }) => {
  const map: Record<string, { dot: string; label: string }> = {
    synced: { dot: 'bg-emerald-500', label: 'Đã đồng bộ' },
    syncing: { dot: 'bg-sky-500 animate-pulse', label: 'Đang đồng bộ...' },
    offline: { dot: 'bg-slate-400', label: 'Offline — sẽ đồng bộ khi có mạng' },
    error: { dot: 'bg-rose-500', label: 'Lỗi đồng bộ' },
    loading: { dot: 'bg-slate-300 animate-pulse', label: 'Đang tải...' },
    'signed-out': { dot: 'bg-slate-300', label: 'Chưa đăng nhập' },
    disabled: { dot: 'bg-slate-300', label: 'Chỉ lưu trên máy' },
  };
  const s = map[cloud.status] || map.disabled;
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`w-2 h-2 rounded-full ${s.dot}`} />
      {!compact && <span>{s.label}</span>}
    </span>
  );
};

// ---------------------------------------------------------------------------

const InstallSection = () => {
  const install = useInstallState();
  const [showIOSHelp, setShowIOSHelp] = useState(false);
  if (install === 'installed') {
    return (
      <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
        <Smartphone className="w-4 h-4 text-emerald-600" />
        Bạn đang dùng bản app đã cài trên thiết bị này.
      </div>
    );
  }
  return (
    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Smartphone className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="text-xs font-bold text-slate-800">Cài app lên thiết bị này</span>
        </div>
        {install === 'available' && (
          <button
            onClick={() => void promptInstall()}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold shrink-0"
          >
            <Download className="w-3.5 h-3.5" /> Cài đặt
          </button>
        )}
        {install === 'ios' && (
          <button
            onClick={() => setShowIOSHelp(v => !v)}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold shrink-0"
          >
            Hướng dẫn
          </button>
        )}
      </div>
      {install === 'ios' && showIOSHelp && (
        <p className="text-[11px] text-slate-600 leading-relaxed">
          Trên Safari: bấm nút <Share className="inline w-3.5 h-3.5 -mt-0.5" /> <strong>Chia sẻ</strong> → chọn{' '}
          <strong>&quot;Thêm vào MH chính&quot;</strong> → <strong>Thêm</strong>.
        </p>
      )}
      {install === 'unsupported' && (
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Mở bằng Chrome/Edge (máy tính, Android) hoặc Safari (iPhone) rồi chọn &quot;Cài đặt ứng dụng&quot; / &quot;Thêm vào màn hình chính&quot; trong menu trình duyệt.
        </p>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------

const SignedOutView = () => {
  const [tab, setTab] = useState<AuthTab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setFeedback(null);
    try {
      await fn();
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Đã có lỗi xảy ra.' });
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mail = email.trim();
    if (tab === 'login') {
      void run(() => signInWithPassword(mail, password));
    } else if (tab === 'signup') {
      void run(async () => {
        const needsConfirm = await signUpWithPassword(mail, password, name.trim());
        if (needsConfirm) {
          setFeedback({ type: 'info', text: `Đã gửi email xác nhận tới ${mail}. Mở hộp thư (kể cả mục Spam) và bấm link để kích hoạt tài khoản.` });
        }
      });
    } else {
      void run(async () => {
        await sendMagicLink(mail);
        setFeedback({ type: 'info', text: `Đã gửi link đăng nhập tới ${mail}. Mở email trên thiết bị này và bấm link là vào.` });
      });
    }
  };

  const onForgot = () => {
    const mail = email.trim();
    if (!mail) {
      setFeedback({ type: 'error', text: 'Nhập email của bạn trước, rồi bấm "Quên mật khẩu".' });
      return;
    }
    void run(async () => {
      await sendPasswordReset(mail);
      setFeedback({ type: 'info', text: `Đã gửi link đặt lại mật khẩu tới ${mail}.` });
    });
  };

  const tabs: { id: AuthTab; label: string }[] = [
    { id: 'login', label: 'Đăng nhập' },
    { id: 'signup', label: 'Đăng ký' },
    { id: 'magic', label: 'Link qua email' },
  ];

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-900 leading-relaxed">
        <strong>Học trên mọi thiết bị:</strong> đăng nhập cùng một tài khoản trên điện thoại, máy tính bảng và máy tính — tiến độ, sổ câu sai, từ vựng và điểm thi tự đồng bộ. Tiến độ hiện có trên máy này sẽ được gộp vào tài khoản.
      </div>

      <button
        onClick={() => void run(signInWithGoogle)}
        disabled={busy}
        className="w-full flex items-center justify-center gap-2 py-2.5 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-800 shadow-sm transition-all disabled:opacity-50"
      >
        <GoogleLogo />
        Tiếp tục với Google
      </button>

      <div className="flex items-center gap-3 text-[11px] text-slate-400">
        <span className="flex-1 h-px bg-slate-200" />
        hoặc dùng email
        <span className="flex-1 h-px bg-slate-200" />
      </div>

      <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl" role="tablist">
        {tabs.map(t => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => {
              setTab(t.id);
              setFeedback(null);
            }}
            className={`py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-all ${
              tab === t.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        {tab === 'signup' && (
          <div className="relative">
            <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoComplete="name"
              placeholder="Tên hiển thị (không bắt buộc)"
              value={name}
              onChange={e => setName(e.target.value)}
              className={inputClass}
            />
          </div>
        )}
        <div className="relative">
          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        {tab !== 'magic' && (
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPw ? 'text' : 'password'}
              required
              minLength={6}
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              placeholder={tab === 'signup' ? 'Mật khẩu (tối thiểu 6 ký tự)' : 'Mật khẩu'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPw(v => !v)}
              aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        )}

        <FeedbackBox feedback={feedback} />

        <button
          type="submit"
          disabled={busy}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-50 text-white text-sm font-bold rounded-xl shadow-md transition-all"
        >
          {busy && <Loader2 className="w-4 h-4 animate-spin" />}
          {tab === 'login' ? 'Đăng nhập' : tab === 'signup' ? 'Tạo tài khoản' : 'Gửi link đăng nhập'}
        </button>

        {tab === 'login' && (
          <button type="button" onClick={onForgot} className="w-full text-center text-xs font-semibold text-indigo-600 hover:underline">
            Quên mật khẩu?
          </button>
        )}
        {tab === 'magic' && (
          <p className="text-[11px] text-slate-500 text-center">Không cần mật khẩu — chưa có tài khoản sẽ tự tạo mới.</p>
        )}
      </form>
    </div>
  );
};

// ---------------------------------------------------------------------------

const NewPasswordView = () => {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setFeedback(null);
        try {
          await updatePassword(password);
        } catch (err) {
          setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Đã có lỗi xảy ra.' });
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="text-sm font-bold text-slate-900">Đặt mật khẩu mới</p>
      <div className="relative">
        <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          placeholder="Mật khẩu mới (tối thiểu 6 ký tự)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className={inputClass}
        />
      </div>
      <FeedbackBox feedback={feedback} />
      <button
        type="submit"
        disabled={busy}
        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl"
      >
        Lưu mật khẩu mới
      </button>
    </form>
  );
};

// ---------------------------------------------------------------------------

const SignedInView = ({ cloud }: { cloud: CloudState }) => {
  const user = cloud.user!;
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(user.name);
  const [showPwForm, setShowPwForm] = useState(false);
  const [newPw, setNewPw] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [, forceTick] = useState(0);

  // Refresh the "x minutes ago" label
  useEffect(() => {
    const t = setInterval(() => forceTick(n => n + 1), 15000);
    return () => clearInterval(t);
  }, []);

  const run = async (fn: () => Promise<void>, success?: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      await fn();
      if (success) setFeedback({ type: 'info', text: success });
    } catch (err) {
      setFeedback({ type: 'error', text: err instanceof Error ? err.message : 'Đã có lỗi xảy ra.' });
    } finally {
      setBusy(false);
    }
  };

  const onSignOut = () =>
    run(async () => {
      try {
        await signOut();
      } catch (err) {
        if (err instanceof UnsyncedChangesError) {
          if (confirm('Một số tiến độ trên máy này CHƯA được đồng bộ (đang offline?). Nếu đăng xuất bây giờ, phần đó sẽ mất. Vẫn đăng xuất?')) {
            await signOut({ force: true });
          }
          return;
        }
        throw err;
      }
    });

  const onDelete = () => {
    const typed = prompt(`Xóa VĨNH VIỄN tài khoản ${user.email} và toàn bộ tiến độ trên đám mây? Không thể hoàn tác.\n\nGõ XOA để xác nhận:`);
    if (typed?.trim().toUpperCase() !== 'XOA') return;
    void run(deleteAccount);
  };

  const providerLabel = user.provider === 'google' ? 'Google' : 'Email';

  return (
    <div className="space-y-4">
      {/* Profile */}
      <div className="flex items-center gap-3">
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" referrerPolicy="no-referrer" className="w-12 h-12 rounded-2xl object-cover border border-slate-200" />
        ) : (
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-sky-500 text-white flex items-center justify-center text-lg font-black">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0 flex-1">
          {editingName ? (
            <form
              className="flex items-center gap-1.5"
              onSubmit={(e) => {
                e.preventDefault();
                void run(async () => {
                  await updateDisplayName(nameDraft.trim());
                  setEditingName(false);
                });
              }}
            >
              <input
                autoFocus
                value={nameDraft}
                onChange={e => setNameDraft(e.target.value)}
                className="flex-1 min-w-0 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              <button type="submit" className="px-2 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold">Lưu</button>
            </form>
          ) : (
            <div className="flex items-center gap-1.5">
              <p className="font-extrabold text-slate-900 truncate">{user.name}</p>
              <button onClick={() => setEditingName(true)} aria-label="Đổi tên" className="p-1 text-slate-400 hover:text-indigo-600">
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          <p className="text-xs text-slate-500 truncate">{user.email}</p>
          <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-600">Đăng nhập qua {providerLabel}</span>
        </div>
      </div>

      {/* Sync status */}
      <div className={`p-3 rounded-2xl border ${cloud.status === 'error' ? 'bg-rose-50 border-rose-200' : 'bg-emerald-50/70 border-emerald-100'}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {cloud.status === 'offline' ? <CloudOff className="w-4 h-4 text-slate-500 shrink-0" /> : <Cloud className="w-4 h-4 text-emerald-600 shrink-0" />}
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-800"><SyncBadge cloud={cloud} /></p>
              <p className="text-[11px] text-slate-500">Lần cuối: {formatRelative(cloud.lastSyncedAt)}</p>
            </div>
          </div>
          <button
            onClick={() => void syncNow()}
            disabled={cloud.status === 'syncing'}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700 disabled:opacity-50 shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${cloud.status === 'syncing' ? 'animate-spin' : ''}`} />
            Đồng bộ ngay
          </button>
        </div>
        {cloud.error && <p className="mt-2 text-[11px] text-rose-700">{cloud.error}</p>}
      </div>

      <InstallSection />

      {/* Change password (email accounts) */}
      {user.provider === 'email' && (
        <div className="space-y-2">
          <button onClick={() => setShowPwForm(v => !v)} className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-indigo-700">
            <KeyRound className="w-3.5 h-3.5" /> Đổi mật khẩu
          </button>
          {showPwForm && (
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void run(async () => {
                  await updatePassword(newPw);
                  setNewPw('');
                  setShowPwForm(false);
                }, 'Đã đổi mật khẩu.');
              }}
            >
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Mật khẩu mới"
                value={newPw}
                onChange={e => setNewPw(e.target.value)}
                className="flex-1 min-w-0 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              <button type="submit" disabled={busy} className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-50">Lưu</button>
            </form>
          )}
        </div>
      )}

      <FeedbackBox feedback={feedback} />

      <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
        <button
          onClick={() => void onSignOut()}
          disabled={busy}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold disabled:opacity-50"
        >
          <LogOut className="w-3.5 h-3.5" /> Đăng xuất
        </button>
        <button onClick={onDelete} disabled={busy} className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-rose-600">
          <Trash2 className="w-3.5 h-3.5" /> Xóa tài khoản
        </button>
      </div>
      <p className="text-[10px] text-slate-400 leading-relaxed">
        Đăng xuất sẽ xóa bản sao tiến độ trên máy này (dữ liệu vẫn an toàn trên đám mây, đăng nhập lại là có).
      </p>
    </div>
  );
};

// ---------------------------------------------------------------------------

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const cloud = useCloud();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  let body: React.ReactNode;
  if (!isCloudConfigured) {
    body = (
      <div className="space-y-4">
        <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
          <strong>Chưa bật đồng bộ đám mây.</strong> App đang lưu tiến độ chỉ trên trình duyệt này. Để đăng nhập và học trên nhiều thiết bị, cần cấu hình Supabase (xem file <code>SUPABASE_SETUP.md</code> trong mã nguồn).
        </div>
        <InstallSection />
      </div>
    );
  } else if (cloud.status === 'loading') {
    body = (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
      </div>
    );
  } else if (cloud.passwordRecovery && cloud.user) {
    body = <NewPasswordView />;
  } else if (cloud.user) {
    body = <SignedInView cloud={cloud} />;
  } else {
    body = (
      <div className="space-y-4">
        <SignedOutView />
        <InstallSection />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tài khoản"
    >
      <div
        className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-100 max-h-[92vh] overflow-y-auto pb-safe sm:pb-0"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-white/95 backdrop-blur border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-900 text-base">Tài Khoản &amp; Đồng Bộ</h3>
          </div>
          <button onClick={onClose} aria-label="Đóng" className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{body}</div>
      </div>
    </div>
  );
};
