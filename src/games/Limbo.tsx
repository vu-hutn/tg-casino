import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Limbo({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [target, setTarget] = useState(2);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const r = 1 + Math.random() * 100;
      if (r >= target) {
        const amt = Math.floor(bet * target); onWin(amt, 'Лимбо'); haptic('success');
        setRes(`🎉 ${r.toFixed(2)}x ≥ ${target}x → +${amt}`);
      } else { haptic('error'); setRes(`${r.toFixed(2)}x < ${target}x → -${bet}`); }
      setBusy(false);
    }, 500);
  };

  return (
    <div className="game-area">
      <div style={{ fontSize: 40 }}>🌠</div>
      <div style={{ display: 'flex', gap: 8, width: '100%' }}>
        {[1.5, 2, 3, 5, 10].map(t => (
          <button key={t} className={`btn ${target === t ? '' : 'secondary'}`} style={{ flex: 1, padding: 10, fontSize: 12 }}
            onClick={() => setTarget(t)}>{t}x</button>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Крутить</button>
    </div>
  );
}
