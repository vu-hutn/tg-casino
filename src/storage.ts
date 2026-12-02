import { UserState, LeaderboardEntry } from './types';

const KEY = 'tg_casino_v1';
const LB_KEY = 'tg_casino_lb_v1';

export function loadUser(id: number, name: string, photo?: string, username?: string): UserState {
  const all = JSON.parse(localStorage.getItem(KEY) || '{}');
  const existing = all[id];
  if (existing) return { ...existing, name, photo, username };
  const fresh: UserState = {
    id, name, photo, username,
    balance: 500,
    lastBonus: 0,
    dailyStreak: 0,
    totalWagered: 0,
    totalWon: 0,
    gamesPlayed: 0,
    bestWin: 0,
    createdAt: Date.now(),
    history: []
  };
  all[id] = fresh;
  localStorage.setItem(KEY, JSON.stringify(all));
  return fresh;
}

export function saveUser(user: UserState) {
  const all = JSON.parse(localStorage.getItem(KEY) || '{}');
  all[user.id] = user;
  localStorage.setItem(KEY, JSON.stringify(all));
  const lb: Record<string, LeaderboardEntry> = JSON.parse(localStorage.getItem(LB_KEY) || '{}');
  lb[String(user.id)] = { id: user.id, name: user.name, photo: user.photo, balance: user.balance };
  localStorage.setItem(LB_KEY, JSON.stringify(lb));
}

export function getLeaderboard(): LeaderboardEntry[] {
  const lb: Record<string, LeaderboardEntry> = JSON.parse(localStorage.getItem(LB_KEY) || '{}');
  return Object.values(lb).sort((a, b) => b.balance - a.balance);
}

export function hasDailyBonus(user: UserState): boolean {
  return Date.now() - user.lastBonus >= 24 * 60 * 60 * 1000;
}

export function getDailyBonusAmount(): number {
  return Math.floor(Math.random() * 111) + 20;
}
