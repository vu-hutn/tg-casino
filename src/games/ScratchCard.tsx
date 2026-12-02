import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

const PRIZES = [0, 0, 10, 30, 100, 300, 1000];

export default function ScratchCard({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [cells, setCells] = useState<number[] | null>(null);
  const [revealed, setRevealed] = useState<boolean[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const start = () => {
    if (!onBet(bet)) return;
    const c = Array.from({ length: 6 }, () => PRIZES[Math.floor(Math.random() * PRIZES.length)]);
    setCells(c); setRevealed(Array(6).fill(false)); setRes(''); setBusy(true);
  };

  const reveal = (i: number) => {
    if (!cells || revealed[i]) return;
    const r = [...revealed]; r[i] = true; setRevealed(r); haptic('light');
    if (r.every(x => x)) {
      const total = cells.reduce((a, b) => a + b, 0);
      if (total > 0) { onWin(total, 'Скретч'); haptic('success'); setRes(`🎉 Сумма призов: ${total}`); }
      else { haptic('error'); setRes(`Пусто → -${bet}`); }
      setBusy(false);
    }
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, width: '100%' }}>
        {(cells ?? Array(6).fill(null)).map((v, i) => (
          <div key={i} onClick={() => reveal(i)} style={{
            aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 800, borderRadius: 10, cursor: 'pointer',
            background: revealed[i] ? (v! > 0 ? '#1b3a2a' : '#3a1b1b') : '#152450',
            color: revealed[i] ? (v! > 0 ? '#33d17a' : '#ff4d5e') : '#9aa5c8'
          }}>{revealed[i] ? (v! > 0 ? `+${v}` : '—') : '🎫'}</div>
        ))}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      {!cells && <><BetInput value={bet} onChange={setBet} /><button className="btn" onClick={start}>Купить карту</button></>}
      {cells && !busy && <button className="btn" onClick={() => setCells(null)}>Новая карта</button>}
    </div>
  );
}
