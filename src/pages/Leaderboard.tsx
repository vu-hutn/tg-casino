import { useMemo } from 'react';
import { getLeaderboard } from '../storage';
import { useGame } from '../context/GameContext';

export default function Leaderboard() {
  const { user } = useGame();
  const lb = useMemo(() => getLeaderboard(), [user.balance]);
  return (
    <div className="page">
      <h1 className="page-title">Лидеры</h1>
      {lb.length === 0 && <div style={{ color: '#9aa5c8' }}>Пока нет игроков</div>}
      {lb.map((e, i) => (
        <div key={e.id} className={`lb-item ${i === 0 ? 'top1' : ''}`}>
          <div className={`lb-rank r${i + 1}`}>{i + 1}</div>
          {e.photo
            ? <img src={e.photo} style={{ width: 32, height: 32, borderRadius: '50%' }} alt="" />
            : <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#152450', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>}
          <div className="lb-name">{e.name}{e.id === user.id ? ' (вы)' : ''}</div>
          <div className="lb-bal">{e.balance.toLocaleString('ru-RU')}</div>
        </div>
      ))}
    </div>
  );
}
