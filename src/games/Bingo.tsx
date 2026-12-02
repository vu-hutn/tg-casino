import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Bingo({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [card] = useState(() => Array.from({ length: 25 }, () => Math.floor(Math.random() * 75) + 1));
  const [drawn, setDrawn] = useState<number[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    const set = new Set<number>();
    while (set.size < 15) set.add(Math.floor(Math.random() * 75) + 1);
    const drawnArr = [...set];
    setDrawn(drawnArr);
    const hits = card.filter(n => set.has(n)).length;
    if (hits >= 5) {
      const amt = bet * (hits * 2); onWin(amt, 'Бинго'); haptic('success');
      setRes(`🎉 BINGO! ${hits} чисел → +${amt}`);
    } else { haptic('error'); setRes(`${hits} чисел → -${bet}`); }
    setBusy(false);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 4, width: '100%' }}>
        {card.map((n, i) => {
          const hit = drawn.includes(n);
          return (
            <div key={i} style={{
              aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 800, borderRadius: 6,
              background: hit ? '#33d17a' : '#152450', color: hit ? '#000' : '#e8ecf8'
            }}>{n}</div>
          );
        })}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть</button>
    </div>
  );
}
