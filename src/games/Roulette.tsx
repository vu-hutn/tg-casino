import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput, QuickBets } from './Controls';
import { haptic } from '../telegram';

export default function Roulette({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState<'red' | 'black' | 'green' | 'even' | 'odd'>('red');
  const [num, setNum] = useState<number | null>(null);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);
  const RED = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];

  const spin = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes(''); setNum(null);
    let i = 0;
    const iv = setInterval(() => {
      setNum(Math.floor(Math.random() * 37));
      i++;
      if (i > 25) {
        clearInterval(iv);
        const n = Math.floor(Math.random() * 37);
        setNum(n);
        let win = false; let mult = 0;
        if (n === 0 && pick === 'green') { win = true; mult = 35; }
        else if (n !== 0 && pick === 'red' && RED.includes(n)) { win = true; mult = 2; }
        else if (n !== 0 && pick === 'black' && !RED.includes(n)) { win = true; mult = 2; }
        else if (n !== 0 && pick === 'even' && n % 2 === 0) { win = true; mult = 2; }
        else if (n !== 0 && pick === 'odd' && n % 2 === 1) { win = true; mult = 2; }
        if (win) { const amt = bet * mult; onWin(amt, 'Рулетка'); haptic('success'); setRes(`🎉 ${n} → +${amt}`); }
        else { haptic('error'); setRes(`❌ ${n} → -${bet}`); }
        setBusy(false);
      }
    }, 80);
  };

  return (
    <div className="game-area">
      <div className="big-emoji" style={{ fontSize: 80, color: num === 0 ? '#33d17a' : num !== null && RED.includes(num) ? '#ff4d5e' : '#e8ecf8' }}>
        {num ?? '🎡'}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', width: '100%' }}>
        {(['red','black','green','even','odd'] as const).map(p => (
          <button key={p} className={`btn ${pick === p ? '' : 'secondary'}`} style={{ flex: '1 1 28%', padding: 10, fontSize: 12 }}
            onClick={() => setPick(p)}>
            {p === 'red' ? '🔴 Красное' : p === 'black' ? '⚫ Чёрное' : p === 'green' ? '🟢 Зеро' : p === 'even' ? 'Чёт' : 'Нечет'}
          </button>
        ))}
      </div>
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <QuickBets onPick={setBet} balance={balance} disabled={busy} />
      <button className="btn" onClick={spin} disabled={busy}>Крутить</button>
    </div>
  );
}
