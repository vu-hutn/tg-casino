import { NavLink } from 'react-router-dom';

const items = [
  { to: '/games', icon: '🎰', label: 'Игры' },
  { to: '/leaderboard', icon: '🏆', label: 'Лидеры' },
  { to: '/profile', icon: '👤', label: 'Профиль' },
  { to: '/profile', icon: '🪙', label: 'Баланс' }
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map((i, idx) => (
        <NavLink key={idx} to={i.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="icon">{i.icon}</span>
          <span>{i.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
