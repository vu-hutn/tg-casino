import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const SEG = [0, 1, 2, 3, 5, 10, 20];

export default function Wheel({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [seg, setSeg] = useState<number | null>(null);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const spin = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    let i = 0;
    const iv = setInterval(() => {
      setSeg(Math.floor(Math.random() * SEG.length));
      i++;
      if (i > 20) {
        clearInterval(iv);
        const final = Math.floor(Math.random() * SEG.length);
        setSeg(final);
        const m = SEG[final];
        if (m >= 1) {
          const amt = bet * m; onWin(amt, 'Колесо'); haptic('success');
          setRes(`🎉 x${m} → +${amt}`);
        } else { haptic('error'); setRes(`x${m} → -${bet}`); }
        setBusy(false);
      }
    }, 90);
  };

  return (
    <div className="game-area">
      <div className="big-emoji" style={{ animation: busy ? 'spin 0.3s linear infinite' : undefined }}>🎡</div>
      <div style={{ fontSize: 20, fontWeight: 800 }}>{seg !== null ? `x${SEG[seg]}` : 'Крутите!'}</div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={spin} disabled={busy}>Крутить</button>
    </div>
  );
}
