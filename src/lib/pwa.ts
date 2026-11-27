interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((cb) => cb());
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    notify();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = null;
    notify();
  });

  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  // Request immersive fullscreen (hide status & nav bars) on first tap on mobile
  const isTouchDevice =
    window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  if (isTouchDevice) {
    const enterFullscreen = () => {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
      }
      window.removeEventListener('pointerdown', enterFullscreen);
    };
    window.addEventListener('pointerdown', enterFullscreen, { passive: true });
  }
}

export function isStandaloneApp(): boolean {
  if (typeof window === 'undefined') return false;
  if (installed) return true;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    nav.standalone === true ||
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    window.matchMedia?.('(display-mode: fullscreen)').matches === true
  );
}

export function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
}

/** True when the user is in a browser (not already running as an installed app). */
export function canInstallApp(): boolean {
  return !isStandaloneApp();
}

export function onInstallAvailabilityChange(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Triggers the native install prompt, or returns `'ios'` if iOS manual instructions are needed. */
export async function promptInstallApp(): Promise<'accepted' | 'dismissed' | 'ios' | 'unavailable'> {
  if (deferredPrompt) {
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      installed = true;
      deferredPrompt = null;
      notify();
    }
    return outcome;
  }
  if (isIosSafari() && !isStandaloneApp()) {
    return 'ios';
  }
  return 'unavailable';
}

/** Attempts to exit fullscreen and close the installed app window. */
export async function quitApp(): Promise<boolean> {
  if (typeof document !== 'undefined' && document.fullscreenElement) {
    await document.exitFullscreen().catch(() => {});
  }
  if (typeof window !== 'undefined') {
    window.close();
    return window.closed;
  }
  return false;
}

