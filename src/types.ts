export interface UserState {
  id: number;
  name: string;
  username?: string;
  photo?: string;
  balance: number;
  lastBonus: number;
  dailyStreak: number;
  totalWagered: number;
  totalWon: number;
  gamesPlayed: number;
  bestWin: number;
  createdAt: number;
  history: HistoryEntry[];
}

export interface HistoryEntry {
  game: string;
  bet: number;
  result: number;
  ts: number;
}

export interface LeaderboardEntry {
  id: number;
  name: string;
  photo?: string;
  balance: number;
}

export interface GameProps {
  onBet: (amount: number) => boolean;
  onWin: (amount: number, game: string) => void;
  balance: number;
}

export interface GameDef {
  id: string;
  name: string;
  emoji: string;
  component: React.ComponentType<GameProps>;
  minBet: number;
}
