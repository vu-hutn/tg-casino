import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function LuckySeven({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [nums, setNums] = useState<number[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    setTimeout(() => {
      const n = [1,2,3].map(() => Math.floor(Math.random() * 10));
      setNums(n);
      const has7 = n.filter(x => x === 7).length;
      if (has7 >= 2) {
        const amt = bet * 7; onWin(amt, 'Счастливая 7'); haptic('success');
        setRes(`🎉 ${has7} семёрки! +${amt}`);
      } else if (has7 === 1) {
        const amt = bet * 2; onWin(amt, 'Счастливая 7'); haptic('success');
        setRes(`🎉 +${amt}`);
      } else { haptic('error'); setRes(`-${bet}`); }
      setBusy(false);
    }, 700);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 14, fontSize: 54 }}>
        {(nums.length ? nums : ['?','?','?']).map((n, i) => (
          <div key={i} style={{ padding: 12, background: '#0f1a3d', borderRadius: 12, color: n === 7 ? '#ffcc33' : '#e8ecf8' }}>{n}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Крутить</button>
    </div>
  );
}
