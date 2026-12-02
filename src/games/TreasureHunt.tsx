import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const REWARDS = [0, 0, 0, 50, 100, 200, 500, 1000];

export default function TreasureHunt({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [cells, setCells] = useState<number[]>([]);
  const [opened, setOpened] = useState<boolean[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const start = () => {
    if (!onBet(bet)) return;
    setCells(Array.from({ length: 9 }, () => REWARDS[Math.floor(Math.random() * REWARDS.length)]));
    setOpened(Array(9).fill(false)); setRes(''); setBusy(true);
  };

  const open = (i: number) => {
    if (opened[i] || !busy) return;
    const o = [...opened]; o[i] = true; setOpened(o); haptic('light');
    if (o.every(x => x)) {
      const total = cells.reduce((a, b) => a + b, 0);
      if (total > 0) { onWin(total, 'Охота'); haptic('success'); setRes(`🎉 Нашли сокровищ на ${total}`); }
      else { haptic('error'); setRes(`Пусто → -${bet}`); }
      setBusy(false);
    }
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, width: '100%' }}>
        {(cells.length ? cells : Array(9).fill(null)).map((v, i) => (
          <div key={i} onClick={() => open(i)} style={{
            aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 800, borderRadius: 10, cursor: 'pointer',
            background: opened[i] ? (v! > 0 ? '#1b3a2a' : '#3a1b1b') : '#152450',
            color: opened[i] ? (v! > 0 ? '#33d17a' : '#9aa5c8') : '#9aa5c8'
          }}>{opened[i] ? (v! > 0 ? `+${v}` : '—') : '📦'}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      {!cells.length && <><BetInput value={bet} onChange={setBet} /><button className="btn" onClick={start}>Начать поиск</button></>}
      {cells.length > 0 && !busy && <button className="btn" onClick={() => { setCells([]); setOpened([]); }}>Ещё раз</button>}
    </div>
  );
}
