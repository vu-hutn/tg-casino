import { useParams, useNavigate } from 'react-router-dom';
import { GAMES } from '../games';
import { useGame } from '../context/GameContext';

export default function GameView() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user, placeBet, addWin } = useGame();
  const game = GAMES.find(g => g.id === id);

  if (!game) {
    return (
      <div className="game-view">
        <div className="back" onClick={() => nav('/games')}>← Назад</div>
        <div>Игра не найдена</div>
      </div>
    );
  }

  const C = game.component;
  return (
    <div className="game-view">
      <div className="back" onClick={() => nav('/games')}>← Назад в игры</div>
      <h1 className="page-title" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <span>{game.emoji}</span>{game.name}
      </h1>
      <C onBet={placeBet} onWin={addWin} balance={user.balance} />
    </div>
  );
}
