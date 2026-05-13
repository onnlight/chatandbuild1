import React, { useState, useEffect } from 'react';
import { Level } from '../types/game';
import { MemoryPuzzle } from './MemoryPuzzle';
import { PatternPuzzle } from './PatternPuzzle';
import { SequencePuzzle } from './SequencePuzzle';
import { Heart, Clock, Trophy } from 'lucide-react';

interface GameScreenProps {
  level: Level;
  lives: number;
  score: number;
  onComplete: (timeRemaining: number) => void;
  onGameOver: () => void;
  onLoseLife: () => void;
  onScoreUpdate: (points: number) => void;
  onAchievement: (id: string, progress?: number) => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  level,
  lives,
  score,
  onComplete,
  onGameOver,
  onLoseLife,
  onScoreUpdate,
  onAchievement,
}) => {
  const [timeRemaining, setTimeRemaining] = useState(level.timeLimit);
  const [startTime] = useState(Date.now());
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onGameOver();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleComplete = (puzzleMistakes?: number) => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const baseScore = level.targetScore;
    const timeBonus = Math.floor(timeRemaining * 10);
    const totalScore = baseScore + timeBonus;
    
    onScoreUpdate(totalScore);

    if (timeTaken < 20) {
      onAchievement('speed_demon');
    }

    if (puzzleMistakes === 0 && level.type === 'memory') {
      onAchievement('perfect_memory');
    }

    if (mistakes === 0) {
      onAchievement('no_mistakes', 1);
    }

    if (level.type === 'pattern') {
      onAchievement('pattern_master', 1);
    }

    onComplete(timeRemaining);
  };

  const handleSequenceComplete = (sequenceLength: number) => {
    if (sequenceLength >= 10) {
      onAchievement('sequence_pro');
    }
    handleComplete();
  };

  const handleMistake = () => {
    setMistakes(prev => prev + 1);
    onLoseLife();
    if (lives <= 1) {
      onGameOver();
    }
  };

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
              Level {level.id} - {level.type.toUpperCase()}
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 shadow-2xl">
          {level.type === 'memory' && (
            <MemoryPuzzle
              difficulty={level.difficulty}
              onComplete={handleComplete}
              onMistake={handleMistake}
            />
          )}
          {level.type === 'pattern' && (
            <PatternPuzzle
              difficulty={level.difficulty}
              onComplete={() => handleComplete()}
              onMistake={handleMistake}
            />
          )}
          {level.type === 'sequence' && (
            <SequencePuzzle
              difficulty={level.difficulty}
              onComplete={handleSequenceComplete}
              onMistake={handleMistake}
            />
          )}
        </div>
      </div>
    </div>
  );
};
