import { useEffect, useRef, useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Crash({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [mult, setMult] = useState(1);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [res, setRes] = useState('');
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const start = () => {
    if (!onBet(bet)) return;
    const c = 1 + Math.random() * 9;
    setMult(1); setPhase('playing'); setRes(''); haptic('light');
    let m = 1;
    timer.current = window.setInterval(() => {
      m = +(m + 0.08 * m).toFixed(2);
      if (m >= c) {
        if (timer.current) clearInterval(timer.current);
        setMult(c);
        setRes(`💥 Краш на ${c.toFixed(2)}x — проигрыш -${bet}`);
        setPhase('done'); haptic('error');
      } else setMult(m);
    }, 120);
  };

  const cashout = () => {
    if (phase !== 'playing') return;
    if (timer.current) clearInterval(timer.current);
    const amt = Math.floor(bet * mult);
    onWin(amt, 'Краш');
    setRes(`💰 Забрали на ${mult.toFixed(2)}x → +${amt}`);
    setPhase('done'); haptic('success');
  };

  return (
    <div className="game-area">
      <div style={{ fontSize: 64, fontWeight: 900, color: mult > 1 ? '#33d17a' : '#ffcc33' }}>{mult.toFixed(2)}x</div>
      {res && <div className={`result-text ${res.includes('💰') ? 'win' : 'lose'}`}>{res}</div>}
      {phase === 'idle' && <><BetInput value={bet} onChange={setBet} /><button className="btn" onClick={start}>Старт</button></>}
      {phase === 'playing' && <button className="btn" onClick={cashout}>Забрать {Math.floor(bet * mult)}</button>}
      {phase === 'done' && <button className="btn" onClick={() => setPhase('idle')}>Ещё</button>}
    </div>
  );
}
