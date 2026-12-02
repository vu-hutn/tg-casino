import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const S = ['💎','👑','🎰','⭐','🍀','💰','💥'];
const P: Record<string, number> = { '💎': 20, '👑': 15, '🎰': 10, '⭐': 8, '🍀': 5, '💰': 3, '💥': 2 };

export default function SlotMachine2({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [reels, setReels] = useState(['💎','👑','🎰','⭐','💰']);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    let t = 0;
    const iv = setInterval(() => {
      setReels(Array.from({ length: 5 }, () => S[Math.floor(Math.random() * S.length)]));
      t++;
      if (t > 15) {
        clearInterval(iv);
        const r = Array.from({ length: 5 }, () => S[Math.floor(Math.random() * S.length)]);
        setReels(r);
        const counts: Record<string, number> = {};
        r.forEach(x => counts[x] = (counts[x] || 0) + 1);
        const maxSym = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
        if (maxSym[1] >= 3) {
          const amt = bet * P[maxSym[0]] * (maxSym[1] - 2);
          onWin(amt, 'Мега-слоты'); haptic('success');
          setRes(`🎉 ${maxSym[1]}× ${maxSym[0]} → +${amt}`);
        } else { haptic('error'); setRes(`-${bet}`); }
        setBusy(false);
      }
    }, 100);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 4 }}>
        {reels.map((s, i) => (
          <div key={i} style={{ padding: 8, background: '#0f1a3d', borderRadius: 8, fontSize: 28 }}>{s}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Крутить</button>
    </div>
  );
}
