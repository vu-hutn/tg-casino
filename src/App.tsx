import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Games from './pages/Games';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import GameView from './pages/GameView';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/games" replace />} />
        <Route path="/games" element={<Games />} />
        <Route path="/game/:id" element={<GameView />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Layout>
  );
}
