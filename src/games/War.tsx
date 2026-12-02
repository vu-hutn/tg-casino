import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function War({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);
  const [cards, setCards] = useState<[string, string] | null>(null);
  const R = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const p = R[Math.floor(Math.random()*R.length)];
      const d = R[Math.floor(Math.random()*R.length)];
      setCards([p, d]);
      const pi = R.indexOf(p); const di = R.indexOf(d);
      if (pi > di) {
        const amt = bet * 2; onWin(amt, 'Война'); haptic('success');
        setRes(`🎉 Вы ${p} > ${d} → +${amt}`);
      } else if (pi === di) {
        onWin(bet, 'Война'); setRes(`Ничья. Возврат ${bet}`);
      } else { haptic('error'); setRes(`Проигрыш ${p} < ${d} → -${bet}`); }
      setBusy(false);
    }, 600);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 30, fontSize: 44 }}>
        <div style={{ color: '#33d17a' }}>{cards?.[0] ?? '🂠'}</div>
        <div style={{ color: '#ff4d5e' }}>{cards?.[1] ?? '🂠'}</div>
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : res.includes('Ничья') ? '' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть</button>
    </div>
  );
}
