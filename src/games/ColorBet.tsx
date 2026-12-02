import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const COLORS = ['#ff4d5e', '#33d17a', '#4d7cff', '#ffcc33'];

export default function ColorBet({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState(0);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);
  const [win, setWin] = useState<number | null>(null);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setWin(null);
    setTimeout(() => {
      const w = Math.floor(Math.random() * 4);
      setWin(w);
      if (w === pick) {
        const amt = bet * 4; onWin(amt, 'Цвет'); haptic('success');
        setRes(`🎉 +${amt}`);
      } else { haptic('error'); setRes(`-${bet}`); }
      setBusy(false);
    }, 700);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 10 }}>
        {COLORS.map((c, i) => (
          <div key={i} style={{
            width: 60, height: 60, borderRadius: '50%', background: c,
            border: pick === i ? '4px solid #fff' : win === i ? '4px solid #ffcc33' : '2px solid transparent',
            cursor: 'pointer', transition: 'all .2s'
          }} onClick={() => !busy && setPick(i)} />
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть (x4)</button>
    </div>
  );
}
