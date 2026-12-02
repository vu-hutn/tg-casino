import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Rocket({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);
  const [mult, setMult] = useState(1);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    let m = 1;
    const target = 1 + Math.random() * 15;
    const iv = setInterval(() => {
      m += 0.15 * m;
      setMult(m);
      if (m >= target) {
        clearInterval(iv); setBusy(false); haptic('error');
        setRes(`🚀 улетела на x${m.toFixed(2)} — проигрыш -${bet}`);
      }
    }, 100);
    setTimeout(() => {
      clearInterval(iv);
      if (m < target) {
        const amt = Math.floor(bet * m); onWin(amt, 'Ракета'); haptic('success');
        setRes(`🛬 вернулись на x${m.toFixed(2)} → +${amt}`);
        setBusy(false);
      }
    }, 2000);
  };

  return (
    <div className="game-area">
      <div className="big-emoji" style={{ animation: busy ? 'pulse 0.4s ease infinite' : undefined }}>🚀</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: '#ffcc33' }}>{mult.toFixed(2)}x</div>
      {res && <div className={`result-text ${res.includes('🛬') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Запустить</button>
    </div>
  );
}
