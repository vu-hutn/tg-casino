import { useState } from 'react';
import { GameProps } from '../types';
import { BetInput } from './Controls';
import { haptic } from '../telegram';

export default function Keno({ onBet, onWin, balance }: GameProps) {
  const [bet, setBet] = useState(30);
  const [picks, setPicks] = useState<Set<number>>(new Set());
  const [drawn, setDrawn] = useState<number[]>([]);
  const [res, setRes] = useState('');
  const [busy, setBusy] = useState(false);

  const toggle = (i: number) => {
    if (busy) return;
    const s = new Set(picks);
    s.has(i) ? s.delete(i) : s.add(i);
    setPicks(s);
  };

  const play = () => {
    if (picks.size === 0) { setRes('Выберите числа'); return; }
    if (!onBet(bet)) return;
    setBusy(true); setRes('');
    const nums: number[] = [];
    while (nums.length < 10) {
      const n = Math.floor(Math.random() * 40) + 1;
      if (!nums.includes(n)) nums.push(n);
    }
    setDrawn(nums);
    const hits = [...picks].filter(p => nums.includes(p)).length;
    const table = [0, 0, 1, 2, 4, 8, 15, 30, 60, 100, 200];
    const m = table[hits] || 0;
    if (m > 0) {
      const amt = bet * m; onWin(amt, 'Кено'); haptic('success');
      setRes(`🎉 ${hits} попаданий! x${m} → +${amt}`);
    } else { haptic('error'); setRes(`${hits} попаданий → -${bet}`); }
    setBusy(false);
  };

  return (
    <div className="game-area">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8,1fr)', gap: 4, width: '100%' }}>
        {Array.from({ length: 40 }).map((_, i) => {
          const n = i + 1;
          const picked = picks.has(n);
          const hit = drawn.includes(n);
          return (
            <div key={n} onClick={() => toggle(n)} style={{
              aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, borderRadius: 6, cursor: 'pointer', fontWeight: 700,
              background: hit && picked ? '#33d17a' : hit ? '#1b3a2a' : picked ? '#3a3a1b' : '#152450',
              color: hit ? '#000' : '#e8ecf8',
              border: picked ? '1px solid #ffcc33' : '1px solid rgba(255,255,255,0.05)'
            }}>{n}</div>
          );
        })}
      </div>
      {res && <div className={`result-text ${res.includes('🎉') ? 'win' : 'lose'}`}>{res}</div>}
      <BetInput value={bet} onChange={setBet} disabled={busy} />
      <button className="btn" onClick={play} disabled={busy}>Играть ({picks.size})</button>
    </div>
  );
}
