import { useGame } from '../context/GameContext';

export default function Profile() {
  const { user, claimBonus, canClaim, resetBalance } = useGame();
  const net = user.totalWon - user.totalWagered;
  return (
    <div className="page">
      <h1 className="page-title">Профиль</h1>
      <div className="card profile-card">
        {user.photo ? <img src={user.photo} alt="" className="avatar" /> : <div className="avatar">👤</div>}
        <div style={{ fontWeight: 800, fontSize: 20 }}>{user.name}</div>
        {user.username && <div style={{ color: '#9aa5c8', fontSize: 13 }}>@{user.username}</div>}
        <div style={{ marginTop: 16, fontSize: 34, fontWeight: 900, color: '#ffcc33' }}>🪙 {user.balance.toLocaleString('ru-RU')}</div>
        <div style={{ color: '#9aa5c8', fontSize: 12, marginTop: 4 }}>Текущий баланс</div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="stat-row"><span>Сыграно игр</span><span className="v">{user.gamesPlayed}</span></div>
        <div className="stat-row"><span>Всего поставлено</span><span className="v">{user.totalWagered.toLocaleString('ru-RU')}</span></div>
        <div className="stat-row"><span>Всего выиграно</span><span className="v">{user.totalWon.toLocaleString('ru-RU')}</span></div>
        <div className="stat-row"><span>Чистая прибыль</span>
          <span className="v" style={{ color: net >= 0 ? '#33d17a' : '#ff4d5e' }}>{net >= 0 ? '+' : ''}{net.toLocaleString('ru-RU')}</span>
        </div>
        <div className="stat-row"><span>Лучший выигрыш</span><span className="v">{user.bestWin.toLocaleString('ru-RU')}</span></div>
        <div className="stat-row"><span>Дней подряд</span><span className="v">{user.dailyStreak}</span></div>
      </div>
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn" disabled={!canClaim} onClick={claimBonus}>
          {canClaim ? '🎁 Получить ежедневный бонус' : '✅ Бонус получен'}
        </button>
        <button className="btn secondary" onClick={resetBalance}>🔄 Сбросить баланс</button>
      </div>
      <h2 style={{ marginTop: 24, marginBottom: 12, color: '#ffcc33', fontSize: 16 }}>История игр</h2>
      {user.history.length === 0 && <div style={{ color: '#9aa5c8', fontSize: 13 }}>Пока нет игр</div>}
      {[...user.history].reverse().map((h, i) => (
        <div key={i} className="stat-row">
          <span>{h.game} · {new Date(h.ts).toLocaleTimeString('ru-RU')}</span>
          <span className="v" style={{ color: h.result >= 0 ? '#33d17a' : '#ff4d5e' }}>
            {h.result >= 0 ? '+' : ''}{h.result}
          </span>
        </div>
      ))}
    </div>
  );
}
