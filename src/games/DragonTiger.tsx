import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function DragonTiger({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState<'dragon' | 'tiger' | 'tie'>('dragon');
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);
  const [cards, setCards] = useState<[string, string] | null>(null);
  const R = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const d = R[Math.floor(Math.random()*R.length)];
      const t = R[Math.floor(Math.random()*R.length)];
      setCards([d, t]);
      const di = R.indexOf(d); const ti = R.indexOf(t);
      let win = false; let mult = 2;
      if (di === ti && pick === 'tie') { win = true; mult = 8; }
      else if (di > ti && pick === 'dragon') win = true;
      else if (ti > di && pick === 'tiger') win = true;
      if (win) {
        const amt = bet * mult; onWin(amt, 'Дракон/Тигр'); haptic('success');
        setRes(`🎉 ${d} vs ${t} x${mult} → +${amt}`);
      } else { haptic('error'); setRes(`${d} vs ${t} → -${bet}`); }
      setBusy(false);
    }, 600);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 30, fontSize: 44 }}>
        <div style={{ color: '#ffcc33' }}>{cards?.[0] ?? '🐉'}</div>
        <div style={{ color: '#ff4d5e' }}>{cards?.[1] ?? '🐯'}</div>
      </div>
      <div style={{ fontSize: 11, color: '#9aa5c8' }}>Дракон / Тигр</div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <div style={{ display: 'flex', gap: 8, width: '100%' }}>
        {(['dragon','tiger','tie'] as const).map(p => (
          <button key={p} className={`btn ${pick === p ? '' : 'secondary'}`} style={{ flex: 1, padding: 10, fontSize: 12 }}
            onClick={() => setPick(p)}>{p === 'dragon' ? '🐉' : p === 'tiger' ? '🐯' : '='}</button>
        ))}
      </div>
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть</button>
    </div>
  );
}
