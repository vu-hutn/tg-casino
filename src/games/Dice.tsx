import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput, QuickBets } from './Controls';
import { haptic } from '../telegram';

export default function Dice({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState<'over' | 'under'>('over');
  const [target, setTarget] = useState(7);
  const [roll, setRoll] = useState<number | null>(null);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true); setRes(''); setRoll(null);
    setTimeout(() => {
      const v = Math.floor(Math.random() * 12) + 1;
      setRoll(v);
      const win = pick === 'over' ? v > target : v < target;
      const multiplier = pick === 'over' ? (12 - target) / 6 : target / 6;
      if (win) {
        const winAmt = Math.floor(bet * (1 + multiplier));
        onWin(winAmt, 'Кости'); haptic('success');
        setRes(`🎉 ${v} → Победа! +${winAmt}`);
      } else { haptic('error'); setRes(`❌ ${v} → Проигрыш -${bet}`); }
      setBusy(false);
    }, 800);
  };

  return (
    <div className="game-area">
      <div className="big-emoji">{roll ?? '🎲'}</div>
      {res && <div className={`result-text ${res.includes('Победа') ? 'win' : 'lose'}`}>{res}</div>}
      <div style={{ color: '#9aa5c8', fontSize: 13 }}>Цель: {target}</div>
      <input type="range" min={2} max={11} value={target} onChange={e => setTarget(Number(e.target.value))} style={{ width: '100%' }} />
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button className={`btn ${pick === 'over' ? '' : 'secondary'}`} onClick={() => setPick('over')}>Больше</button>
        <button className={`btn ${pick === 'under' ? '' : 'secondary'}`} onClick={() => setPick('under')}>Меньше</button>
      </div>
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <QuickBets onPick={setBet} balance={balance} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Бросить</button>
    </div>
  );
}
