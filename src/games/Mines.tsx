import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Mines({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [mines, setMines] = useState<Set<number>>(new Set());
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [res, setRes] = useState('');
  const [busted, setBusted] = useState<number | null>(null);

  const start = () => {
    if (!onBet(bet)) return;
    const set = new Set<number>();
    while (set.size < 5) set.add(Math.floor(Math.random() * 25));
    setMines(set); setRevealed(new Set());
    setPhase('playing'); setBusted(null); setRes('');
  };

  const click = (i: number) => {
    if (phase !== 'playing' || revealed.has(i)) return;
    if (mines.has(i)) {
      setBusted(i); setPhase('done');
      setRes(`💥 Мина! -${bet}`); haptic('error');
    } else {
      const n = new Set(revealed); n.add(i); setRevealed(n); haptic('light');
    }
  };

  const cashout = () => {
    const mult = 1 + revealed.size * 0.25;
    const amt = Math.floor(bet * mult);
    onWin(amt, 'Мины');
    setRes(`💰 Забрали ${amt} (${mult.toFixed(2)}x)`);
    setPhase('done'); haptic('success');
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 6, width: '100%' }}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} onClick={() => click(i)} style={{
            aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, borderRadius: 8, cursor: 'pointer',
            background: revealed.has(i) ? '#1b3a2a' : busted === i ? '#3a1b1b' : '#152450',
            border: revealed.has(i) ? '1px solid #33d17a' : busted === i ? '1px solid #ff4d5e' : '1px solid rgba(255,255,255,0.05)'
          }}>{revealed.has(i) ? '💎' : busted === i ? '💣' : ''}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('💰') ? 'win' : 'lose'}`}>{res}</div>}
      {phase === 'idle' && <><BetInput value={bet} onChange={setBet} /><button className="btn" onClick={start}>Начать</button></>}
      {phase === 'playing' && <button className="btn" onClick={cashout} disabled={revealed.size === 0}>Забрать {Math.floor(bet * (1 + revealed.size * 0.25))}</button>}
      {phase === 'done' && <button className="btn" onClick={() => setPhase('idle')}>Ещё</button>}
    </div>
  );
}
