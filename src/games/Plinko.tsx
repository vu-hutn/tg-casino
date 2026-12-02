import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const MULT = [5, 2, 1.5, 1, 0.5, 0.2, 0.5, 1, 1.5, 2, 5];

export default function Plinko({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [res, setRes] = useState('');
  const [idx, setIdx] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const drop = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes(''); setIdx(null);
    let i = 0;
    const iv = setInterval(() => {
      setIdx(Math.floor(Math.random() * MULT.length));
      i++;
      if (i > 15) {
        clearInterval(iv);
        const final = Math.floor(Math.random() * MULT.length);
        setIdx(final);
        const m = MULT[final];
        if (m >= 1) {
          const amt = Math.floor(bet * m);
          onWin(amt, 'Плинко'); haptic('success');
          setRes(`🎉 x${m} → +${amt}`);
        } else { haptic('error'); setRes(`x${m} → -${bet}`); }
        setBusy(false);
      }
    }, 80);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 3, width: '100%' }}>
        {MULT.map((m, i) => (
          <div key={i} style={{
            flex: 1, padding: '10px 2px', borderRadius: 6, fontSize: 10, fontWeight: 800, textAlign: 'center',
            background: idx === i ? '#ffcc33' : m >= 1 ? '#1b3a2a' : '#3a1b1b',
            color: idx === i ? '#000' : m >= 1 ? '#33d17a' : '#ff4d5e'
          }}>{m}x</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={drop} disabled={busy}>Бросить шарик</button>
    </div>
  );
}
