import { GameDef } from '../types';
import CoinFlip from './CoinFlip';
import Dice from './Dice';
import Slots from './Slots';
import Roulette from './Roulette';
import Blackjack from './Blackjack';
import Crash from './Crash';
import Mines from './Mines';
import Plinko from './Plinko';
import Wheel from './Wheel';
import Keno from './Keno';
import HiLo from './HiLo';
import Baccarat from './Baccarat';
import Rocket from './Rocket';
import JacksOrBetter from './JacksOrBetter';
import GuessNumber from './GuessNumber';
import EvenOdd from './EvenOdd';
import ScratchCard from './ScratchCard';
import ColorBet from './ColorBet';
import Tower from './Tower';
import Limbo from './Limbo';
import SlotMachine2 from './SlotMachine2';
import LuckySeven from './LuckySeven';
import Bingo from './Bingo';
import Craps from './Craps';
import DragonTiger from './DragonTiger';
import War from './War';
import ThreeCardPoker from './ThreeCardPoker';
import SicBo from './SicBo';
import TreasureHunt from './TreasureHunt';
import FortuneWheel from './FortuneWheel';

export const GAMES: GameDef[] = [
  { id: 'coinflip', name: 'Орёл/Решка', emoji: '🪙', component: CoinFlip, minBet: 30 },
  { id: 'dice', name: 'Кости', emoji: '🎲', component: Dice, minBet: 30 },
  { id: 'slots', name: 'Слоты', emoji: '🎰', component: Slots, minBet: 30 },
  { id: 'roulette', name: 'Рулетка', emoji: '🎡', component: Roulette, minBet: 30 },
  { id: 'blackjack', name: 'Блэкджек', emoji: '♠️', component: Blackjack, minBet: 30 },
  { id: 'crash', name: 'Краш', emoji: '📈', component: Crash, minBet: 30 },
  { id: 'mines', name: 'Мины', emoji: '💣', component: Mines, minBet: 30 },
  { id: 'plinko', name: 'Плинко', emoji: '🔴', component: Plinko, minBet: 30 },
  { id: 'wheel', name: 'Колесо', emoji: '🎯', component: Wheel, minBet: 30 },
  { id: 'keno', name: 'Кено', emoji: '🎱', component: Keno, minBet: 30 },
  { id: 'hilo', name: 'Хай-Лоу', emoji: '🃏', component: HiLo, minBet: 30 },
  { id: 'baccarat', name: 'Баккара', emoji: '👑', component: Baccarat, minBet: 30 },
  { id: 'rocket', name: 'Ракета', emoji: '🚀', component: Rocket, minBet: 30 },
  { id: 'jacks', name: 'Джекс или Лучше', emoji: '🂡', component: JacksOrBetter, minBet: 30 },
  { id: 'guess', name: 'Угадай число', emoji: '🔢', component: GuessNumber, minBet: 30 },
  { id: 'evenodd', name: 'Чёт/Нечет', emoji: '♻️', component: EvenOdd, minBet: 30 },
  { id: 'scratch', name: 'Скретч-карта', emoji: '🎫', component: ScratchCard, minBet: 30 },
  { id: 'color', name: 'Цвет', emoji: '🎨', component: ColorBet, minBet: 30 },
  { id: 'tower', name: 'Башня', emoji: '🏰', component: Tower, minBet: 30 },
  { id: 'limbo', name: 'Лимбо', emoji: '🌠', component: Limbo, minBet: 30 },
  { id: 'slot2', name: 'Мега-слоты', emoji: '💎', component: SlotMachine2, minBet: 30 },
  { id: 'lucky7', name: 'Счастливая 7', emoji: '7️⃣', component: LuckySeven, minBet: 30 },
  { id: 'bingo', name: 'Бинго', emoji: '🎯', component: Bingo, minBet: 30 },
  { id: 'craps', name: 'Крэпс', emoji: '🎲', component: Craps, minBet: 30 },
  { id: 'dragontiger', name: 'Дракон/Тигр', emoji: '🐉', component: DragonTiger, minBet: 30 },
  { id: 'war', name: 'Война', emoji: '⚔️', component: War, minBet: 30 },
  { id: 'tcp', name: '3-Карт Покер', emoji: '🃏', component: ThreeCardPoker, minBet: 30 },
  { id: 'sicbo', name: 'Сик-Бо', emoji: '🎴', component: SicBo, minBet: 30 },
  { id: 'treasure', name: 'Охота за сокровищами', emoji: '💰', component: TreasureHunt, minBet: 30 },
  { id: 'fortune', name: 'Колесо Фортуны', emoji: '🎡', component: FortuneWheel, minBet: 30 },
];
