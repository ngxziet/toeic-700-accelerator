/** Prepare the study tabs once per production build without repeating it on every visit. */
export function prepareOfflineStudy(loadTabs: () => Promise<unknown>): (() => void) | undefined {
  if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;

  const worker = navigator.serviceWorker;
  // The runtime hash changes when lazy chunk filenames change. Unlike the
  // document's full script list, it is stable while other scripts are loading.
  const build = document.querySelector('link[rel="preload"][href^="/_next/static/chunks/webpack-"]')?.getAttribute('href')
    ?? document.querySelector('script[src^="/_next/static/chunks/webpack-"]')?.getAttribute('src');
  const cacheName = 'toeic-vibe-offline-study';
  const marker = '/offline-study-build';
  let disposed = false;
  let preparing = false;
  let ready = false;
  let cancelIdle: (() => void) | undefined;

  const canPrepare = () => !disposed && !document.hidden && navigator.onLine && !!worker.controller;

  const prepare = async () => {
    cancelIdle = undefined;
    if (!canPrepare()) return;
    preparing = true;
    try {
      const cache = build ? await caches.open(cacheName).catch(() => null) : null;
      const cached = await cache?.match(marker);
      if (cached && (await cached.text()) === build) {
        ready = true;
        return;
      }
      if (!canPrepare()) return;
      await loadTabs();
      ready = true;
      await cache?.put(marker, new Response(build ?? ''));
    } catch {
      // A later online visit can retry a download that didn't complete.
    } finally {
      preparing = false;
    }
  };

  const schedule = () => {
    if (!canPrepare()) {
      cancelIdle?.();
      cancelIdle = undefined;
      return;
    }
    if (ready || preparing || cancelIdle) return;

    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(() => void prepare(), { timeout: 3000 });
      cancelIdle = () => window.cancelIdleCallback(id);
    } else {
      const id = window.setTimeout(() => void prepare(), 1500);
      cancelIdle = () => window.clearTimeout(id);
    }
  };

  worker.addEventListener('controllerchange', schedule);
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('online', schedule);
  window.addEventListener('offline', schedule);
  void worker.register('/sw.js').catch(() => {});
  schedule();

  return () => {
    disposed = true;
    worker.removeEventListener('controllerchange', schedule);
    document.removeEventListener('visibilitychange', schedule);
    window.removeEventListener('online', schedule);
    window.removeEventListener('offline', schedule);
    cancelIdle?.();
  };
}
