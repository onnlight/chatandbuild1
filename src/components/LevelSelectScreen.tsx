import React from 'react';
import { Level } from '../types/game';
import { ArrowLeft, Lock, CheckCircle, Star } from 'lucide-react';

interface LevelSelectScreenProps {
  levels: Level[];
  completedLevels: number[];
  currentLevel: number;
  onSelectLevel: (levelId: number) => void;
  onBack: () => void;
}

export const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  levels,
  completedLevels,
  currentLevel,
  onSelectLevel,
  onBack,
}) => {
  const getPuzzleIcon = (type: string) => {
    switch (type) {
      case 'memory': return '🧠';
      case 'pattern': return '🎯';
      case 'sequence': return '🔢';
      default: return '🎮';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-white hover:text-purple-400 transition-colors"
        >
          <ArrowLeft size={24} />
          <span className="text-xl font-semibold">Back</span>
        </button>

        <h1 className="text-5xl font-bold text-white mb-8">Level Select</h1>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {levels.map(level => {
            const isCompleted = completedLevels.includes(level.id);
            const isUnlocked = level.id <= currentLevel;
            const isActive = level.id === currentLevel;

            return (
              <button
                key={level.id}
                onClick={() => isUnlocked && onSelectLevel(level.id)}
                disabled={!isUnlocked}
                className={`aspect-square rounded-2xl p-6 transition-all transform hover:scale-105 ${
                  isCompleted
                    ? 'bg-gradient-to-br from-green-600 to-emerald-700 shadow-lg shadow-green-500/30'
                    : isActive
                    ? 'bg-gradient-to-br from-purple-600 to-pink-600 shadow-lg shadow-purple-500/30'
                    : isUnlocked
                    ? 'bg-gray-700 hover:bg-gray-600'
                    : 'bg-gray-800 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex flex-col items-center justify-center h-full gap-3">
                  {!isUnlocked ? (
                    <Lock className="text-gray-600" size={40} />
                  ) : (
                    <>
                      <div className="text-4xl">{getPuzzleIcon(level.type)}</div>
                      <div className="text-white font-bold text-2xl">Level {level.id}</div>
                      {isCompleted && <CheckCircle className="text-white" size={24} />}
                      {isActive && !isCompleted && <Star className="text-yellow-400" size={24} />}
                      <div className="text-white/80 text-sm capitalize">{level.type}</div>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
