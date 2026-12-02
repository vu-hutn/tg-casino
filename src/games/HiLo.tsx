import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function HiLo({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [cur, setCur] = useState(7);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const guess = (hi: boolean) => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const next = Math.floor(Math.random() * 13) + 1;
      const win = hi ? next > cur : next < cur;
      if (win) {
        const amt = bet * 2; onWin(amt, 'Хай-Лоу'); haptic('success');
        setRes(`🎉 ${next} — победа! +${amt}`);
      } else { haptic('error'); setRes(`❌ ${next} — проигрыш -${bet}`); }
      setCur(next); setBusy(false);
    }, 600);
  };

  return (
    <div className="game-area">
      <div className="big-emoji">{['','🂡','🂢','🂣','🂤','🂥','🂦','🂧','🂨','🂩','🂪','🂫','🂭','🂮'][cur]}</div>
      <div style={{ fontSize: 14, color: '#9aa5c8' }}>Текущая карта: {cur}</div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button className="btn" onClick={() => guess(true)} disabled={busy}>Выше</button>
        <button className="btn secondary" onClick={() => guess(false)} disabled={busy}>Ниже</button>
      </div>
      <BetInput value={bet} onChange={setBet} disabled={busy} />
    </div>
  );
}
