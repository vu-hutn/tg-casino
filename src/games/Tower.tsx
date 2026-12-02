import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Tower({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [level, setLevel] = useState(0);
  const [res, setRes] = useState('');

  const start = () => {
    if (!onBet(bet)) return;
    setLevel(0); setPhase('playing'); setRes('');
  };

  const pick = (correct: boolean) => {
    if (phase !== 'playing') return;
    if (correct) {
      const nl = level + 1; setLevel(nl); haptic('light');
      if (nl >= 8) {
        const amt = bet * 20; onWin(amt, 'Башня');
        setRes(`🎉 Прошли все 8 уровней! +${amt}`);
        setPhase('done'); haptic('success');
      }
    } else {
      setRes(`💥 Упали на уровне ${level + 1}. -${bet}`);
      setPhase('done'); haptic('error');
    }
  };

  const playLevel = () => Math.floor(Math.random() * 2);
  const currentMult = 1 + level * 1.5;

  return (
    <div className="game-area">
      <div style={{ fontSize: 48 }}>🏰</div>
      <div style={{ fontSize: 16, fontWeight: 800 }}>Уровень {level} / 8</div>
      {level > 0 && <div style={{ color: '#33d17a' }}>Множитель: x{currentMult.toFixed(2)}</div>}
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      {phase === 'idle' && <><BetInput value={bet} onChange={setBet} /><button className="btn" onClick={start}>Начать подъём</button></>}
      {phase === 'playing' && <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        {[0, 1].map(i => (
          <button key={i} className="btn secondary" style={{ flex: 1 }} onClick={() => pick(playLevel() === i)}>{i === 0 ? '⬅️' : '➡️'}</button>
        ))}
      </div>}
      {phase === 'done' && <button className="btn" onClick={() => setPhase('idle')}>Ещё</button>}
    </div>
  );
}
