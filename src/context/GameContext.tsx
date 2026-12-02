import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { UserState } from '../types';
import { loadUser, saveUser, hasDailyBonus, getDailyBonusAmount } from '../storage';
import { getTgUser } from '../telegram';

interface Toast { id: number; msg: string; type?: 'success'|'error'|''; }

interface Ctx {
  user: UserState;
  placeBet: (amount: number) => boolean;
  addWin: (amount: number, game: string) => void;
  claimBonus: () => void;
  canClaim: boolean;
  toasts: Toast[];
  toast: (msg: string, type?: 'success'|'error'|'') => void;
  resetBalance: () => void;
}

const GameContext = createContext<Ctx>(null!);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserState>(() => {
    const t = getTgUser();
    return loadUser(t.id, t.name, t.photo, t.username);
  });
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => { saveUser(user); }, [user]);

  const toast = useCallback((msg: string, type: 'success'|'error'|'' = '') => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2500);
  }, []);

  const placeBet = useCallback((amount: number): boolean => {
    if (amount < 30) { toast('Мин. ставка 30', 'error'); return false; }
    if (user.balance < amount) { toast('Недостаточно средств', 'error'); return false; }
    setUser(u => ({ ...u, balance: u.balance - amount, totalWagered: u.totalWagered + amount, gamesPlayed: u.gamesPlayed + 1 }));
    return true;
  }, [user.balance, toast]);

  const addWin = useCallback((amount: number, game: string) => {
    setUser(u => {
      const newBal = u.balance + amount;
      const history = [...u.history, { game, bet: 0, result: amount, ts: Date.now() }].slice(-50);
      return { ...u, balance: newBal, totalWon: u.totalWon + amount, bestWin: Math.max(u.bestWin, amount), history };
    });
  }, []);

  const claimBonus = useCallback(() => {
    if (!hasDailyBonus(user)) return;
    const amt = getDailyBonusAmount();
    setUser(u => ({ ...u, balance: u.balance + amt, lastBonus: Date.now(), dailyStreak: u.dailyStreak + 1 }));
    toast(`+${amt} монет бонус!`, 'success');
  }, [user, toast]);

  const resetBalance = useCallback(() => {
    setUser(u => ({ ...u, balance: 500, history: [] }));
    toast('Баланс сброшен', 'success');
  }, [toast]);

  return (
    <GameContext.Provider value={{ user, placeBet, addWin, claimBonus, canClaim: hasDailyBonus(user), toasts, toast, resetBalance }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
