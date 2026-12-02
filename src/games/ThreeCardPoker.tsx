import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function ThreeCardPoker({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [cards, setCards] = useState<string[]>([]);
  const [dealer, setDealer] = useState<string[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const SUITS = ['♠','♥','♦','♣'];
  const R = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
  const draw = () => R[Math.floor(Math.random()*13)] + SUITS[Math.floor(Math.random()*4)];

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const p = [draw(), draw(), draw()];
      const d = [draw(), draw(), draw()];
      setCards(p); setDealer(d);
      const score = (c: string[]) => Math.max(...c.map(x => R.indexOf(x.slice(0, -1))));
      const ps = score(p); const ds = score(d);
      if (ps > ds) {
        const amt = bet * 2; onWin(amt, '3-Карт Покер'); haptic('success');
        setRes(`🎉 Победа! +${amt}`);
      } else { haptic('error'); setRes(`Проигрыш -${bet}`); }
      setBusy(false);
    }, 600);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 4, fontSize: 22 }}>
        {dealer.length ? dealer : ['🂠','🂠','🂠']}
      </div>
      <div style={{ fontSize: 11, color: '#9aa5c8' }}>Дилер</div>
      <div style={{ display: 'flex', gap: 4, fontSize: 22 }}>
        {cards.length ? cards : ['🂠','🂠','🂠']}
      </div>
      <div style={{ fontSize: 11, color: '#9aa5c8' }}>Ваши</div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Раздать</button>
    </div>
  );
}
