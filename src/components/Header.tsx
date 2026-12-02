import { useGame } from '../context/GameContext';

export default function Header() {
  const { user } = useGame();
  return (
    <header className="header">
      <div className="logo">👑 GOLDEN CASINO</div>
      <div className="balance-chip">🪙 {user.balance.toLocaleString('ru-RU')}</div>
    </header>
  );
}
