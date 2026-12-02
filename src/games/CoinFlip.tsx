import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput, QuickBets } from './Controls';
import { haptic } from '../telegram';

export default function CoinFlip({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [choice, setChoice] = useState<'heads' | 'tails'>('heads');
  const [result, setResult] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [anim, setAnim] = useState('🪙');

  const play = () => {
    if (spinning) return;
    if (!onBet(bet)) return;
    setSpinning(true); setResult(null);
    let i = 0;
    const t = setInterval(() => { setAnim(i % 2 === 0 ? '🪙' : '🌕'); i++; }, 80);
    setTimeout(() => {
      clearInterval(t);
      const win = Math.random() < 0.5 ? 'heads' : 'tails';
      const isWin = win === choice;
      setAnim(win === 'heads' ? '🪙' : '🌕');
      if (isWin) { haptic('success'); setResult(`Победа! +${bet * 2}`); onWin(bet * 2, 'Орёл/Решка'); }
      else { haptic('error'); setResult(`Проигрыш -${bet}`); }
      setSpinning(false);
    }, 1200);
  };

  return (
    <div className="game-area">
      <div className="big-emoji" style={{ animation: spinning ? 'spin 0.4s linear infinite' : undefined }}>{anim}</div>
      {result && <div className={`result-text ${result.startsWith('Победа') ? 'win' : 'lose'}`}>{result}</div>}
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button className={`btn ${choice === 'heads' ? '' : 'secondary'}`} onClick={() => setChoice('heads')}>Орёл</button>
        <button className={`btn ${choice === 'tails' ? '' : 'secondary'}`} onClick={() => setChoice('tails')}>Решка</button>
      </div>
      <BetInput value={bet} onChange={setBet} disabled={spinning} />
      <QuickBets onPick={setBet} balance={balance} disabled={spinning} />
      <button className="btn" onClick={play} disabled={spinning}>Играть</button>
    </div>
  );
}
