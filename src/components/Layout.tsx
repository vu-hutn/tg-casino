import React from 'react';
import Header from './Header';
import BottomNav from './BottomNav';
import { useGame } from '../context/GameContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { toasts } = useGame();
  return (
    <div className="app">
      <Header />
      <div className="toast-wrap">
        {toasts.map(t => <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>)}
      </div>
      {children}
      <BottomNav />
    </div>
  );
}
