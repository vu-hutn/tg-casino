import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

function draw() { return Math.floor(Math.random() * 10) + 2; }
function score(cards: number[]) {
  let s = cards.reduce((a, b) => a + b, 0);
  let aces = cards.filter(c => c === 11).length;
  while (s > 21 && aces > 0) { s -= 10; aces--; }
  return s;
}

export default function Blackjack({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [player, setPlayer] = useState<number[]>([]);
  const [dealer, setDealer] = useState<number[]>([]);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const start = () => {
    if (!onBet(bet)) return;
    setPlayer([draw(), draw()]);
    setDealer([draw(), draw()]);
    setPhase('playing'); setRes(''); haptic('light');
  };

  const finish = (p: number[], d: number[]) => {
    setBusy(true);
    let dd = [...d];
    while (score(dd) < 17) dd.push(draw());
    setDealer(dd);
    const ps = score(p); const ds = score(dd);
    let msg = '';
    if (ps > 21) { msg = `Перебор! -${bet}`; haptic('error'); }
    else if (ds > 21 || ps > ds) {
      const amt = bet * 2; onWin(amt, 'Блэкджек');
      msg = `🎉 Победа! +${amt}`; haptic('success');
    } else if (ps === ds) { onWin(bet, 'Блэкджек'); msg = `Ничья. Возврат ${bet}`; }
    else { msg = `Проигрыш -${bet}`; haptic('error'); }
    setRes(msg); setPhase('done');
    setTimeout(() => setBusy(false), 500);
  };

  const hit = () => {
    const p = [...player, draw()];
    setPlayer(p);
    if (score(p) > 21) finish(p, dealer);
  };

  return (
    <div className="game-area">
      <div style={{ width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: '#9aa5c8' }}>Дилер: {dealer.length ? score(dealer) : '—'}</div>
        <div style={{ fontSize: 28 }}>{dealer.map(c => `🂠${c}`).join(' ') || '🂠 🂠'}</div>
      </div>
      <div style={{ width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: '#9aa5c8' }}>Вы: {player.length ? score(player) : '—'}</div>
        <div style={{ fontSize: 28 }}>{player.map(c => `🂠${c}`).join(' ')}</div>
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : res.includes('Ничья') ? '' : 'lose'}`}>{res}</div>}
      {phase === 'idle' && <>
        <BetInput value={bet} onChange={setBet} />
        <button className="btn" onClick={start}>Раздать</button>
      </>}
      {phase === 'playing' && <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button className="btn" onClick={hit} disabled={busy}>Ещё</button>
        <button className="btn secondary" onClick={() => finish(player, dealer)} disabled={busy}>Хватит</button>
      </div>}
      {phase === 'done' && <button className="btn" onClick={() => { setPhase('idle'); setPlayer([]); setDealer([]); setRes(''); }}>Новая игра</button>}
    </div>
  );
}
