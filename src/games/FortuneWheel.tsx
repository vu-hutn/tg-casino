import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const SECTORS = [
  { label: '0x', mult: 0, color: '#3a1b1b' },
  { label: '1.5x', mult: 1.5, color: '#1b3a2a' },
  { label: '0x', mult: 0, color: '#3a1b1b' },
  { label: '2x', mult: 2, color: '#1b3a2a' },
  { label: '0x', mult: 0, color: '#3a1b1b' },
  { label: '3x', mult: 3, color: '#1b3a2a' },
  { label: '0x', mult: 0, color: '#3a1b1b' },
  { label: '10x', mult: 10, color: '#ffcc33' },
];

export default function FortuneWheel({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [idx, setIdx] = useState<number | null>(null);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const spin = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    let i = 0;
    const iv = setInterval(() => {
      setIdx(Math.floor(Math.random() * SECTORS.length));
      i++;
      if (i > 30) {
        clearInterval(iv);
        const final = Math.floor(Math.random() * SECTORS.length);
        setIdx(final);
        const s = SECTORS[final];
        if (s.mult > 0) {
          const amt = Math.floor(bet * s.mult); onWin(amt, 'Фортуна'); haptic('success');
          setRes(`🎉 ${s.label} → +${amt}`);
        } else { haptic('error'); setRes(`💨 ${s.label} → -${bet}`); }
        setBusy(false);
      }
    }, 80);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, width: '100%' }}>
        {SECTORS.map((s, i) => (
          <div key={i} style={{
            padding: 14, borderRadius: 8, textAlign: 'center', fontWeight: 800, fontSize: 13,
            background: idx === i ? '#ffcc33' : s.color,
            color: idx === i ? '#000' : s.mult > 0 ? '#33d17a' : '#ff4d5e',
            transform: idx === i ? 'scale(1.1)' : 'scale(1)',
            transition: 'transform .1s'
          }}>{s.label}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={spin} disabled={busy}>Крутить</button>
    </div>
  );
}
