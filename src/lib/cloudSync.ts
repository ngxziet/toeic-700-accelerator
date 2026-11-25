'use client';

import { useSyncExternalStore } from 'react';
import type { SupabaseClient, User } from '@supabase/supabase-js';
import { UserProgress } from '../types/toeic';
import {
  applyRemoteProgress,
  createDefaultProgress,
  getLocalRevision,
  getStoredProgress,
  getSyncMeta,
  normalizeProgress,
  setSyncMeta,
  subscribeProgress,
} from './storage';
import { mergeProgress } from './syncMerge';

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** False when the env vars are missing — the app then runs local-only. */
export const isCloudConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const TABLE = 'user_progress';
const AUTH_STORAGE_KEY = 'toeic_vibe_auth';
const PUSH_DEBOUNCE_MS = 1500;
const PERIODIC_SYNC_MS = 2 * 60 * 1000;

let clientPromise: Promise<SupabaseClient> | null = null;

// Loaded lazily so supabase-js never weighs on the first page load.
const getSupabase = (): Promise<SupabaseClient> => {
  if (!isCloudConfigured) return Promise.reject(new Error('Cloud sync is not configured'));
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: AUTH_STORAGE_KEY,
        },
      })
    ).catch(error => {
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
};

// ---------------------------------------------------------------------------
// Observable state (consumed via the useCloud() hook)
// ---------------------------------------------------------------------------

export type SyncStatus = 'disabled' | 'loading' | 'signed-out' | 'syncing' | 'synced' | 'offline' | 'error';

export interface CloudUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  provider: string;
}

export interface CloudState {
  status: SyncStatus;
  user: CloudUser | null;
  lastSyncedAt: number | null;
  error: string | null;
  /** True after opening a password-reset link: the UI should ask for a new password. */
  passwordRecovery: boolean;
}

let state: CloudState = {
  status: isCloudConfigured ? 'signed-out' : 'disabled',
  user: null,
  lastSyncedAt: null,
  error: null,
  passwordRecovery: false,
};
const SERVER_STATE = state;

const stateListeners = new Set<() => void>();
const setState = (patch: Partial<CloudState>) => {
  state = { ...state, ...patch };
  stateListeners.forEach(l => l());
};

export const useCloud = (): CloudState =>
  useSyncExternalStore(
    (cb) => {
      stateListeners.add(cb);
      return () => {
        stateListeners.delete(cb);
      };
    },
    () => state,
    () => SERVER_STATE
  );

const toCloudUser = (u: User): CloudUser => {
  const meta = (u.user_metadata || {}) as Record<string, unknown>;
  const email = u.email || '';
  return {
    id: u.id,
    email,
    name: (meta.full_name as string) || (meta.name as string) || email.split('@')[0] || 'Học viên',
    avatarUrl: (meta.avatar_url as string) || (meta.picture as string) || null,
    provider: (u.app_metadata?.provider as string) || 'email',
  };
};

// ---------------------------------------------------------------------------
// Error messages in Vietnamese
// ---------------------------------------------------------------------------

export const describeError = (err: unknown): string => {
  const msg = err instanceof Error ? err.message : typeof err === 'string' ? err : (err as { message?: string })?.message || '';
  const m = msg.toLowerCase();
  if (m.includes('invalid login credentials')) return 'Sai email hoặc mật khẩu.';
  if (m.includes('email not confirmed')) return 'Email chưa được xác nhận. Hãy mở hộp thư và bấm link xác nhận.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Email này đã có tài khoản. Hãy đăng nhập.';
  if (m.includes('password should be at least') || m.includes('weak password')) return 'Mật khẩu quá yếu (tối thiểu 6 ký tự).';
  if (m.includes('rate limit') || m.includes('too many') || m.includes('security purposes'))
    return 'Thao tác quá nhiều lần. Vui lòng đợi một chút rồi thử lại.';
  if (m.includes('unable to validate email') || m.includes('invalid email')) return 'Email không hợp lệ.';
  if (m.includes('provider is not enabled')) return 'Cách đăng nhập này chưa được bật trong Supabase.';
  if (m.includes('failed to fetch') || m.includes('network')) return 'Không kết nối được máy chủ. Kiểm tra mạng.';
  if (m.includes('permission denied'))
    return 'Máy chủ chưa cấp quyền lưu dữ liệu (chạy lại file supabase/schema.sql trên Supabase).';
  if (m.includes('relation') && m.includes('does not exist'))
    return 'Chưa tạo bảng dữ liệu trên Supabase (chạy file supabase/schema.sql).';
  return msg || 'Đã có lỗi xảy ra.';
};

// ---------------------------------------------------------------------------
// Sync engine
// ---------------------------------------------------------------------------

const sameData = (a: UserProgress, b: UserProgress | null) => a === b || (!!b && JSON.stringify(a) === JSON.stringify(b));

let inFlight: Promise<void> | null = null;
let rerunRequested = false;

/** Pull the cloud copy, merge with local changes if needed, and push the result. */
export const syncNow = (): Promise<void> => requestSync(false);

const requestSync = (checkVersionFirst: boolean): Promise<void> => {
  if (!state.user) return Promise.resolve();
  if (inFlight) {
    if (!checkVersionFirst) rerunRequested = true;
    return inFlight;
  }
  inFlight = runSync(checkVersionFirst).finally(() => {
    inFlight = null;
    if (rerunRequested) {
      rerunRequested = false;
      void syncNow();
    }
  });
  return inFlight;
};

const runSync = async (checkVersionFirst: boolean): Promise<void> => {
  const user = state.user;
  if (!user) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    setState({ status: 'offline' });
    return;
  }

  try {
    const sb = await getSupabase();
    // An idle check can avoid transferring and parsing the entire progress record.
    if (checkVersionFirst && state.status === 'synced') {
      const before = getSyncMeta();
      if (before.userId === user.id && before.remoteVersion && !before.dirty) {
        const { data: version, error: versionError } = await sb.from(TABLE).select('updated_at').eq('user_id', user.id).maybeSingle();
        if (versionError) throw versionError;
        const after = getSyncMeta();
        if (version?.updated_at === before.remoteVersion && after.remoteVersion === before.remoteVersion &&
            after.userId === user.id && !after.dirty) return;
      }
    }
    if (state.user?.id !== user.id) return;
    setState({ status: 'syncing', error: null });
    const { data: row, error } = await sb.from(TABLE).select('data, updated_at').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    if (state.user?.id !== user.id) return;

    const meta = getSyncMeta();
    const revisionAtRead = getLocalRevision();
    const local = getStoredProgress();
    const remote = row ? normalizeProgress(row.data) : null;

    let result: UserProgress;
    if (meta.userId === user.id) {
      const remoteChanged = !!row && row.updated_at !== meta.remoteVersion;
      if (meta.dirty && remote && remoteChanged) result = mergeProgress(local, remote); // edited on both devices
      else if (meta.dirty || !remote) result = local;                                  // only this device changed
      else if (remoteChanged) result = remote;                                           // only the cloud changed
      else result = local;                                                               // nothing new
    } else if (meta.userId === null) {
      // Progress made on this device before signing in → bring it into the account
      result = remote ? mergeProgress(remote, local) : local;
    } else {
      // Local data belongs to a different account: never mix it in
      result = remote ?? createDefaultProgress();
    }

    // The user changed something while we were downloading: start over so it isn't overwritten.
    if (getLocalRevision() !== revisionAtRead) {
      rerunRequested = true;
      return;
    }

    if (!sameData(result, local)) applyRemoteProgress(result);

    let version: string | null = row?.updated_at ?? null;
    if (!sameData(result, remote)) {
      const { data: saved, error: upErr } = await sb
        .from(TABLE)
        .upsert({ user_id: user.id, data: result })
        .select('updated_at')
        .single();
      if (upErr) throw upErr;
      version = saved.updated_at;
    }
    if (state.user?.id !== user.id) return;

    const now = Date.now();
    setSyncMeta({
      userId: user.id,
      remoteVersion: version,
      // Changes made during the upload stay dirty and get pushed next round
      dirty: getLocalRevision() !== revisionAtRead,
      lastSyncedAt: now,
    });
    setState({ status: 'synced', lastSyncedAt: now, error: null });
    if (getSyncMeta().dirty) schedulePush();
  } catch (err) {
    if (state.user?.id !== user.id) return;
    const offline = typeof navigator !== 'undefined' && !navigator.onLine;
    setState({ status: offline ? 'offline' : 'error', error: offline ? null : describeError(err) });
  }
};

let pushTimer: ReturnType<typeof setTimeout> | null = null;
const schedulePush = () => {
  if (!state.user || !navigator.onLine) return;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    void syncNow();
  }, PUSH_DEBOUNCE_MS);
};

// ---------------------------------------------------------------------------
// Lifecycle
// ---------------------------------------------------------------------------

let initialized = false;
let periodicSync: number | undefined;

const updatePeriodicSync = () => {
  if (state.user && !document.hidden && navigator.onLine) {
    periodicSync ??= window.setInterval(() => void requestSync(true), PERIODIC_SYNC_MS);
  } else {
    window.clearInterval(periodicSync);
    periodicSync = undefined;
  }
};

const isResumingAuth = () => {
  const { search, hash } = window.location;
  const callbackParams = ['code', 'access_token', 'error', 'error_description', 'error_code'];
  if ([new URLSearchParams(search), new URLSearchParams(hash.slice(1))]
    .some(params => callbackParams.some(key => params.has(key)))) return true;
  try {
    return !!localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return true;
  }
};

/** Call once on the client. Safe to call when cloud sync is not configured. */
export const initCloudSync = (openAccount = false): void => {
  if (initialized || typeof window === 'undefined' || !isCloudConfigured) return;
  if (!openAccount && !isResumingAuth()) return;
  initialized = true;
  setState({ status: 'loading', error: null });

  getSupabase()
    .then((sb) => {
      sb.auth.onAuthStateChange((event, session) => {
        // Supabase recommends not awaiting other Supabase calls inside this callback.
        setTimeout(() => {
          if (event === 'PASSWORD_RECOVERY') setState({ passwordRecovery: true });
          const nextUser = session?.user ? toCloudUser(session.user) : null;
          const changed = nextUser?.id !== state.user?.id;
          if (!nextUser) {
            setState({ user: null, status: 'signed-out', passwordRecovery: false });
            updatePeriodicSync();
            return;
          }
          setState({ user: nextUser, status: changed ? 'syncing' : state.status });
          updatePeriodicSync();
          if (changed) void syncNow();
        }, 0);
      });

      subscribeProgress(source => {
        if (source === 'local') schedulePush();
      });

      document.addEventListener('visibilitychange', () => {
        updatePeriodicSync();
        if (!document.hidden && navigator.onLine) void requestSync(true);
      });
      window.addEventListener('online', () => {
        updatePeriodicSync();
        void syncNow();
      });
      window.addEventListener('offline', () => {
        updatePeriodicSync();
        if (state.user) setState({ status: 'offline' });
      });
    })
    .catch(err => {
      initialized = false;
      setState({ status: 'error', error: describeError(err) });
    });
};

if (typeof window !== 'undefined' && isCloudConfigured) {
  // A signed-out tab can stay light and still pick up a login in another tab.
  window.addEventListener('storage', event => {
    if (event.key === AUTH_STORAGE_KEY && event.newValue) initCloudSync();
  });
  window.addEventListener('online', () => initCloudSync());
}

// ---------------------------------------------------------------------------
// Account actions (used by the account modal)
// ---------------------------------------------------------------------------

const redirectTo = () => window.location.origin + '/';

const getAccountClient = () => {
  initCloudSync(true);
  return getSupabase();
};

export const signInWithPassword = async (email: string, password: string) => {
  const sb = await getAccountClient();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw new Error(describeError(error));
};

/** Returns true when the user must confirm their email before signing in. */
export const signUpWithPassword = async (email: string, password: string, name: string): Promise<boolean> => {
  const sb = await getAccountClient();
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: redirectTo(), data: name ? { full_name: name } : undefined },
  });
  if (error) throw new Error(describeError(error));
  // With "Confirm email" on, Supabase returns a user but no session.
  // An empty identities list means the email is already registered.
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    throw new Error('Email này đã có tài khoản. Hãy đăng nhập.');
  }
  return !data.session;
};

export const sendMagicLink = async (email: string) => {
  const sb = await getAccountClient();
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo() } });
  if (error) throw new Error(describeError(error));
};

export const signInWithGoogle = async () => {
  const sb = await getAccountClient();
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirectTo() } });
  if (error) throw new Error(describeError(error));
};

export const sendPasswordReset = async (email: string) => {
  const sb = await getAccountClient();
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirectTo() });
  if (error) throw new Error(describeError(error));
};

export const updatePassword = async (password: string) => {
  const sb = await getSupabase();
  const { error } = await sb.auth.updateUser({ password });
  if (error) throw new Error(describeError(error));
  setState({ passwordRecovery: false });
};

export const updateDisplayName = async (name: string) => {
  const sb = await getSupabase();
  const { data, error } = await sb.auth.updateUser({ data: { full_name: name } });
  if (error) throw new Error(describeError(error));
  if (data.user) setState({ user: toCloudUser(data.user) });
};

// Wipe this device so the next person (or account) starts clean.
const clearDevice = () => {
  applyRemoteProgress(createDefaultProgress());
  setSyncMeta({ userId: null, remoteVersion: null, dirty: false, lastSyncedAt: null });
};

/** True when there are local changes that have not reached the cloud yet. */
export const hasUnsyncedChanges = () => getSyncMeta().dirty;

/**
 * Upload pending changes, sign out, and clear this device's local copy
 * (everything stays safe in the cloud).
 */
export class UnsyncedChangesError extends Error {}

export const signOut = async (options?: { force?: boolean }) => {
  if (getSyncMeta().dirty) await syncNow();
  if (getSyncMeta().dirty && !options?.force) {
    throw new UnsyncedChangesError('Còn thay đổi chưa đồng bộ lên đám mây.');
  }
  const sb = await getSupabase();
  await sb.auth.signOut({ scope: 'local' });
  clearDevice();
  setState({ user: null, status: 'signed-out', lastSyncedAt: null, error: null, passwordRecovery: false });
};

/** Permanently delete the account and its cloud data. */
export const deleteAccount = async () => {
  const sb = await getSupabase();
  const { error } = await sb.rpc('delete_my_account');
  if (error) throw new Error(describeError(error));
  await sb.auth.signOut({ scope: 'local' }).catch(() => {});
  clearDevice();
  setState({ user: null, status: 'signed-out', lastSyncedAt: null, error: null, passwordRecovery: false });
};
