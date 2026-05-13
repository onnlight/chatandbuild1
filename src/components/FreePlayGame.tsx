import React, { useState, useEffect } from 'react';
import { PuzzleType } from '../types/game';
import { MemoryPuzzle } from './MemoryPuzzle';
import { PatternPuzzle } from './PatternPuzzle';
import { SequencePuzzle } from './SequencePuzzle';
import { Heart, Clock, Trophy, RotateCcw, Home } from 'lucide-react';

interface FreePlayGameProps {
  puzzleType: PuzzleType;
  difficulty: number;
  onBack: () => void;
}

const TIME_LIMIT = 60;

export const FreePlayGame: React.FC<FreePlayGameProps> = ({ puzzleType, difficulty, onBack }) => {
  const [phase, setPhase] = useState<'playing' | 'complete' | 'gameOver'>('playing');
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(TIME_LIMIT);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase('gameOver');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const handleComplete = () => {
    const timeBonus = Math.floor(timeRemaining * 10);
    const totalScore = 100 + timeBonus;
    setScore(totalScore);

    if (phase === 'playing') {
      setPhase('complete');
    }
  };

  const handleMistake = () => {
    setLives(prev => {
      const next = prev - 1;
      if (next <= 0) {
        setTimeout(() => setPhase('gameOver'), 100);
      }
      return Math.max(0, next);
    });
  };

  const handleRetry = () => {
    setPhase('playing');
    setLives(3);
    setScore(0);
    setMistakes(0);
    setTimeRemaining(TIME_LIMIT);
  };

  const typeLabel = puzzleType.charAt(0).toUpperCase() + puzzleType.slice(1);

  if (phase === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center">
          <Trophy className="text-yellow-400 mx-auto mb-6" size={80} />
          <h1 className="text-5xl font-bold text-green-400 mb-4">Puzzle Complete!</h1>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-2xl">
            <div className="text-white text-2xl mb-2">
              <span className="text-gray-400">Score:</span>{' '}
              <span className="font-bold">{score}</span>
            </div>
          </div>
          <div className="space-y-4">
            <button
              onClick={handleRetry}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <RotateCcw size={24} />
              Play Again
            </button>
            <button
              onClick={onBack}
              className="w-full py-4 bg-gray-700 text-white rounded-xl font-semibold text-xl hover:bg-gray-600 transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <Home size={24} />
              Free Play Select
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'gameOver') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center">
          <h1 className="text-6xl font-bold text-red-400 mb-4">Game Over</h1>
          <div className="space-y-4">
            <button
              onClick={handleRetry}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <RotateCcw size={24} />
              Try Again
            </button>
            <button
              onClick={onBack}
              className="w-full py-4 bg-gray-700 text-white rounded-xl font-semibold text-xl hover:bg-gray-600 transform hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <Home size={24} />
              Free Play Select
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-2xl">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Heart className="text-red-500" size={24} />
                <span className="text-white text-xl font-bold">{lives}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-blue-400" size={24} />
                <span className="text-white text-xl font-bold">{timeRemaining}s</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="text-yellow-400" size={24} />
                <span className="text-white text-xl font-bold">{score}</span>
              </div>
            </div>
            <div className="text-white text-xl font-bold">
              Free Play - {typeLabel} (Difficulty {difficulty})
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 shadow-2xl">
          {puzzleType === 'memory' && (
            <MemoryPuzzle
              difficulty={difficulty}
              onComplete={handleComplete}
              onMistake={handleMistake}
            />
          )}
          {puzzleType === 'pattern' && (
            <PatternPuzzle
              difficulty={difficulty}
              onComplete={() => handleComplete()}
              onMistake={handleMistake}
            />
          )}
          {puzzleType === 'sequence' && (
            <SequencePuzzle
              difficulty={difficulty}
              onComplete={() => handleComplete()}
              onMistake={handleMistake}
            />
          )}
        </div>
      </div>
    </div>
  );
};
