import React from 'react';
import { Trophy, ArrowRight, Home } from 'lucide-react';

interface LevelCompleteScreenProps {
  level: number;
  score: number;
  timeBonus: number;
  onNextLevel: () => void;
  onMainMenu: () => void;
}

export const LevelCompleteScreen: React.FC<LevelCompleteScreenProps> = ({
  level,
  score,
  timeBonus,
  onNextLevel,
  onMainMenu,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center">
        <Trophy className="text-yellow-400 mx-auto mb-6" size={80} />
        <h1 className="text-6xl font-bold text-green-400 mb-4">Level Complete!</h1>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-2xl">
          <div className="space-y-4">
            <div className="flex justify-between text-white text-xl">
              <span>Level:</span>
              <span className="font-bold">{level}</span>
            </div>
            <div className="flex justify-between text-white text-xl">
              <span>Score:</span>
              <span className="font-bold">{score}</span>
            </div>
            <div className="flex justify-between text-yellow-400 text-xl">
              <span>Time Bonus:</span>
              <span className="font-bold">+{timeBonus}</span>
            </div>
            <div className="border-t border-gray-600 pt-4">
              <div className="flex justify-between text-white text-2xl font-bold">
                <span>Total:</span>
                <span>{score + timeBonus}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={onNextLevel}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
          >
            Next Level
            <ArrowRight size={24} />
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
