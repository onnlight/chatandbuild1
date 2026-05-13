import React from 'react';
import { Trophy, Play, Award, RotateCcw, Gamepad2 } from 'lucide-react';
import { GameState } from '../types/game';

interface MainMenuProps {
  gameState: GameState;
  onStartGame: () => void;
  onShowAchievements: () => void;
  onShowLevels: () => void;
  onFreePlay: () => void;
  onResetGame: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  gameState,
  onStartGame,
  onShowAchievements,
  onShowLevels,
  onFreePlay,
  onResetGame,
}) => {
  const unlockedAchievements = gameState.achievements.filter(a => a.unlocked).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            Puzzle Master
          </h1>
          <p className="text-gray-300 text-xl">Test your memory, pattern recognition, and sequencing skills!</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-2xl">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-400">{gameState.completedLevels.length}</div>
              <div className="text-gray-400 mt-2">Levels Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400">{gameState.totalScore}</div>
              <div className="text-gray-400 mt-2">Total Score</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400">{unlockedAchievements}</div>
              <div className="text-gray-400 mt-2">Achievements</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={onStartGame}
            className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-2xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <Play size={32} />
            {gameState.completedLevels.length > 0 ? 'Continue' : 'Start Game'}
          </button>

          <button
            onClick={onShowLevels}
            className="w-full py-4 bg-gray-700 text-white rounded-xl font-semibold text-xl hover:bg-gray-600 transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <Trophy size={24} />
            Level Select
          </button>

          <button
            onClick={onShowAchievements}
            className="w-full py-4 bg-gray-700 text-white rounded-xl font-semibold text-xl hover:bg-gray-600 transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <Award size={24} />
            Achievements ({unlockedAchievements}/{gameState.achievements.length})
          </button>

          <button
            onClick={onFreePlay}
            className="w-full py-4 bg-gray-700 text-white rounded-xl font-semibold text-xl hover:bg-gray-600 transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <Gamepad2 size={24} />
            Free Play
          </button>

          <button
            onClick={onResetGame}
            className="w-full py-4 bg-red-600/20 text-red-400 rounded-xl font-semibold text-xl hover:bg-red-600/30 transform hover:scale-105 transition-all flex items-center justify-center gap-3 border border-red-600/50"
          >
            <RotateCcw size={24} />
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  );
};
