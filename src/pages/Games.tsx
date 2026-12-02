import { Link } from 'react-router-dom';
import { GAMES } from '../games';
import { useGame } from '../context/GameContext';

export default function Games() {
  const { claimBonus, canClaim } = useGame();
  return (
    <div className="page">
      <h1 className="page-title">Игры</h1>
      {canClaim && (
        <div className="card" style={{ marginBottom: 16, textAlign: 'center', background: 'linear-gradient(135deg,#2a1a00,#3d2600)', borderColor: '#ffcc33' }}>
          <div style={{ fontSize: 40 }}>🎁</div>
          <div style={{ fontWeight: 800, margin: '8px 0' }}>Ежедневный бонус доступен!</div>
          <div style={{ fontSize: 13, color: '#9aa5c8', marginBottom: 12 }}>От 20 до 130 монет</div>
          <button className="btn" onClick={claimBonus}>Забрать бонус</button>
        </div>
      )}
      <div className="games-grid">
        {GAMES.map(g => (
          <Link key={g.id} to={`/game/${g.id}`} className="game-card">
            <span className="emoji">{g.emoji}</span>
            <span className="name">{g.name}</span>
            <span className="min">мин. ставка {g.minBet}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
