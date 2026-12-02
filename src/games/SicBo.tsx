import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function SicBo({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [pick, setPick] = useState<'big' | 'small'>('big');
  const [dice, setDice] = useState<number[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const play = () => {
    if (!onBet(bet)) return;
    setBusy(true);
    setTimeout(() => {
      const d = [Math.floor(Math.random()*6)+1, Math.floor(Math.random()*6)+1, Math.floor(Math.random()*6)+1];
      setDice(d);
      const sum = d.reduce((a, b) => a + b, 0);
      const big = sum >= 11 && sum <= 17;
      const small = sum >= 4 && sum <= 10;
      const win = (pick === 'big' && big) || (pick === 'small' && small);
      if (win) {
        const amt = bet * 2; onWin(amt, 'Сик-Бо'); haptic('success');
        setRes(`🎉 Сумма ${sum} → +${amt}`);
      } else { haptic('error'); setRes(`Сумма ${sum} → -${bet}`); }
      setBusy(false);
    }, 600);
  };

  const F = ['','⚀','⚁','⚂','⚃','⚄','⚅'];

  return (
    <div className="game-area">
      <div style={{ display: 'flex', gap: 12, fontSize: 44 }}>
        {(dice.length ? dice : [0,0,0]).map((d, i) => <div key={i}>{d ? F[d] : '🎲'}</div>)}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        <button className={`btn ${pick === 'big' ? '' : 'secondary'}`} onClick={() => setPick('big')}>Большой</button>
        <button className={`btn ${pick === 'small' ? '' : 'secondary'}`} onClick={() => setPick('small')}>Малый</button>
      </div>
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть</button>
    </div>
  );
}
