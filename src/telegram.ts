declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        initDataUnsafe?: {
          user?: { id: number; first_name: string; last_name?: string; username?: string; photo_url?: string };
        };
        ready: () => void;
        expand: () => void;
        setHeaderColor: (c: string) => void;
        setBackgroundColor: (c: string) => void;
        HapticFeedback?: { impactOccurred: (s: string) => void; notificationOccurred: (s: string) => void };
      };
    };
  }
}

export function initTelegram() {
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    tg.setHeaderColor?.('#0a1230');
    tg.setBackgroundColor?.('#0a1230');
  }
}

export function getTgUser() {
  const tg = window.Telegram?.WebApp;
  const u = tg?.initDataUnsafe?.user;
  if (u) {
    return {
      id: u.id,
      name: [u.first_name, u.last_name].filter(Boolean).join(' '),
      username: u.username,
      photo: u.photo_url
    };
  }
  let localId = Number(localStorage.getItem('tg_fake_id'));
  if (!localId) {
    localId = Math.floor(Math.random() * 1000000) + 1000;
    localStorage.setItem('tg_fake_id', String(localId));
  }
  return { id: localId, name: 'Гость', username: 'guest', photo: undefined };
}

export function haptic(type: 'light'|'medium'|'heavy'|'success'|'error'|'warning' = 'light') {
  const h = window.Telegram?.WebApp?.HapticFeedback;
  if (!h) return;
  if (type === 'success' || type === 'error' || type === 'warning') h.notificationOccurred(type);
  else h.impactOccurred(type);
}
