import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function GuessNumber({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [guess, setGuess] = useState(5);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const n = Math.floor(Math.random() * 10) + 1;
      if (n === guess) {
        const amt = bet * 10; onWin(amt, 'Угадай число'); haptic('success');
        setRes(`🎉 Число ${n}! +${amt}`);
      } else { haptic('error'); setRes(`Число было ${n} → -${bet}`); }
      setBusy(false);
    }, 600);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8, width: '100%' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <button key={i} onClick={() => setGuess(i + 1)} style={{
            padding: 14, borderRadius: 10, fontSize: 18, fontWeight: 800,
            background: guess === i + 1 ? '#ffcc33' : '#152450',
            color: guess === i + 1 ? '#000' : '#e8ecf8'
          }}>{i + 1}</button>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Угадать (x10)</button>
    </div>
  );
}
