import React from 'react';
import { RotateCcw, Home } from 'lucide-react';

interface GameOverScreenProps {
  score: number;
  onRetry: () => void;
  onMainMenu: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRetry, onMainMenu }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center">
        <h1 className="text-6xl font-bold text-red-400 mb-4">Game Over</h1>
        <p className="text-gray-300 text-2xl mb-8">Final Score: {score}</p>

        <div className="space-y-4">
          <button
            onClick={onRetry}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <RotateCcw size={24} />
            Try Again
          </button>

          <button
            onClick={onMainMenu}
            className="w-full py-4 bg-gray-700 text-white rounded-xl font-semibold text-xl hover:bg-gray-600 transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            <Home size={24} />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};
