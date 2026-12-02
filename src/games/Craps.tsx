import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Craps({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [dice, setDice] = useState<[number, number] | null>(null);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const d: [number, number] = [Math.floor(Math.random()*6)+1, Math.floor(Math.random()*6)+1];
      setDice(d);
      const sum = d[0] + d[1];
      if (sum === 7 || sum === 11) {
        const amt = bet * 2; onWin(amt, 'Крэпс'); haptic('success');
        setRes(`🎉 Сумма ${sum} → +${amt}`);
      } else if (sum === 2 || sum === 3 || sum === 12) {
        haptic('error'); setRes(`❌ ${sum} → -${bet}`);
      } else {
        onWin(bet, 'Крэпс');
        setRes(`Ничья (${sum}). Возврат ${bet}`);
      }
      setBusy(false);
    }, 700);
  };

  const F = ['','⚀','⚁','⚂','⚃','⚄','⚅'];

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 20, fontSize: 60 }}>
        <div>{dice ? F[dice[0]] : '🎲'}</div>
        <div>{dice ? F[dice[1]] : '🎲'}</div>
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : res.includes('Ничья') ? '' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Бросить</button>
    </div>
  );
}
