import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function EvenOdd({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState<'even' | 'odd'>('even');
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const n = Math.floor(Math.random() * 100);
      const isEven = n % 2 === 0;
      if ((pick === 'even') === isEven) {
        const amt = bet * 2; onWin(amt, 'Чёт/Нечет'); haptic('success');
        setRes(`🎉 ${n} → +${amt}`);
      } else { haptic('error'); setRes(`❌ ${n} → -${bet}`); }
      setBusy(false);
    }, 500);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button className={`btn ${pick === 'even' ? '' : 'secondary'}`} onClick={() => setPick('even')}>Чётное</button>
        <button className={`btn ${pick === 'odd' ? '' : 'secondary'}`} onClick={() => setPick('odd')}>Нечётное</button>
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть</button>
    </div>
  );
}
