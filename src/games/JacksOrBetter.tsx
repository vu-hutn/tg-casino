import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const SUITS = ['♠','♥','♦','♣'];
const RANKS = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];

export default function JacksOrBetter({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [cards, setCards] = useState<string[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    const c = Array.from({ length: 5 }, () => RANKS[Math.floor(Math.random()*13)] + SUITS[Math.floor(Math.random()*4)]);
    setCards(c);
    setTimeout(() => {
      const ranks = c.map(x => x.slice(0, -1));
      const counts: Record<string, number> = {};
      ranks.forEach(r => counts[r] = (counts[r] || 0) + 1);
      const max = Math.max(...Object.values(counts));
      let payout = 0;
      if (max >= 4) payout = bet * 25;
      else if (max === 3) payout = bet * 3;
      else if (max === 2) {
        const r = Object.keys(counts).find(k => counts[k] === 2);
        if (r === 'J' || r === 'Q' || r === 'K' || r === 'A') payout = bet * 2;
      }
      if (payout > 0) { onWin(payout, 'Джекс'); haptic('success'); setRes(`🎉 +${payout}`); }
      else { haptic('error'); setRes(`-${bet}`); }
      setBusy(false);
    }, 500);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 4, fontSize: 24 }}>
        {(cards.length ? cards : ['🂠','🂠','🂠','🂠','🂠']).map((c, i) => (
          <div key={i} style={{ padding: 8, background: '#0f1a3d', borderRadius: 6 }}>{c}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Раздать</button>
    </div>
  );
}
