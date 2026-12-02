import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

function card() { return Math.floor(Math.random() * 9) + 1; }

export default function Baccarat({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState<'player' | 'banker' | 'tie'>('player');
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);
  const [scores, setScores] = useState<[number, number] | null>(null);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes(''); setScores(null);
    setTimeout(() => {
      const p = (card() + card()) % 10;
      const b = (card() + card()) % 10;
      setScores([p, b]);
      let win = false; let mult = 2;
      if (p === b && pick === 'tie') { win = true; mult = 9; }
      else if (p > b && pick === 'player') win = true;
      else if (b > p && pick === 'banker') win = true;
      if (win) {
        const amt = bet * mult; onWin(amt, 'Баккара'); haptic('success');
        setRes(`🎉 ${p}:${b} победа x${mult} → +${amt}`);
      } else { haptic('error'); setRes(`${p}:${b} → -${bet}`); }
      setBusy(false);
    }, 700);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 30, fontSize: 40, fontWeight: 900 }}>
        <div style={{ color: '#33d17a' }}>{scores ? scores[0] : '?'}</div>
        <div style={{ color: '#ffcc33' }}>{scores ? scores[1] : '?'}</div>
      </div>
      <div style={{ fontSize: 11, color: '#9aa5c8' }}>Игрок / Банкир</div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <div style={{ display: 'flex', gap: 8, width: '100%' }}>
        {(['player','banker','tie'] as const).map(p => (
          <button key={p} className={`btn ${pick === p ? '' : 'secondary'}`} style={{ flex: 1, padding: 10, fontSize: 12 }}
            onClick={() => setPick(p)}>{p === 'player' ? 'Игрок' : p === 'banker' ? 'Банкир' : 'Ничья'}</button>
        ))}
      </div>
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Раздать</button>
    </div>
  );
}
