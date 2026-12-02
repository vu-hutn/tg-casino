import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput, QuickBets } from './Controls';
import { haptic } from '../telegram';

const SYMS = ['🍒', '🍋', '🔔', '💎', '7️⃣', '⭐'];
const PAYOUT: Record<string, number> = { '🍒': 2, '🍋': 3, '🔔': 5, '💎': 10, '7️⃣': 20, '⭐': 50 };

export default function Slots({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [reels, setReels] = useState(['🍒','🍋','🔔']);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    let t = 0;
    const iv = setInterval(() => {
      setReels([SYMS[Math.floor(Math.random()*6)], SYMS[Math.floor(Math.random()*6)], SYMS[Math.floor(Math.random()*6)]]);
      t++;
      if (t > 12) {
        clearInterval(iv);
        const r = [SYMS[Math.floor(Math.random()*6)], SYMS[Math.floor(Math.random()*6)], SYMS[Math.floor(Math.random()*6)]];
        setReels(r);
        if (r[0] === r[1] && r[1] === r[2]) {
          const amt = bet * PAYOUT[r[0]];
          onWin(amt, 'Слоты'); haptic('success');
          setRes(`🎉 ДЖЕКПОТ ${r[0]} x${PAYOUT[r[0]]}! +${amt}`);
        } else if (r[0] === r[1] || r[1] === r[2] || r[0] === r[2]) {
          const amt = Math.floor(bet * 1.5);
          onWin(amt, 'Слоты'); haptic('success');
          setRes(`Пара! +${amt}`);
        } else { haptic('error'); setRes(`Проигрыш -${bet}`); }
        setBusy(false);
      }
    }, 100);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 14, fontSize: 54 }}>
        {reels.map((s, i) => <div key={i} style={{ padding: 12, background: '#0f1a3d', borderRadius: 12 }}>{s}</div>)}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') || res.includes('Пара') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <QuickBets onPick={setBet} balance={balance} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Крутить</button>
    </div>
  );
}
