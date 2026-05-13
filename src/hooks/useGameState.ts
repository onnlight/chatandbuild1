import { useState, useEffect } from 'react';
import { GameState } from '../types/game';
import { initialAchievements } from '../data/achievements';

const STORAGE_KEY = 'puzzle_game_state';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      currentLevel: 1,
      score: 0,
      totalScore: 0,
      lives: 3,
      achievements: initialAchievements,
      completedLevels: [],
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const updateScore = (points: number) => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + points,
      totalScore: prev.totalScore + points,
    }));
  };

  const loseLife = () => {
    setGameState(prev => ({
      ...prev,
      lives: Math.max(0, prev.lives - 1),
    }));
  };

  const completeLevel = (levelId: number, timeRemaining: number) => {
    const timeBonus = Math.floor(timeRemaining * 10);
    setGameState(prev => {
      const newCompletedLevels = [...prev.completedLevels];
      if (!newCompletedLevels.includes(levelId)) {
        newCompletedLevels.push(levelId);
      }

      return {
        ...prev,
        completedLevels: newCompletedLevels,
        currentLevel: Math.min(levelId + 1, 10),
        score: prev.score + timeBonus,
        totalScore: prev.totalScore + timeBonus,
        lives: 3,
      };
    });
  };

  const unlockAchievement = (achievementId: string) => {
    setGameState(prev => ({
      ...prev,
      achievements: prev.achievements.map(a =>
        a.id === achievementId ? { ...a, unlocked: true } : a
      ),
    }));
  };

  const updateAchievementProgress = (achievementId: string, progress: number) => {
    setGameState(prev => {
      const achievement = prev.achievements.find(a => a.id === achievementId);
      if (achievement && achievement.progress === Math.min(progress, achievement.target)) {
        return prev;
      }
      return {
        ...prev,
        achievements: prev.achievements.map(a =>
          a.id === achievementId ? { ...a, progress: Math.min(progress, a.target) } : a
        ),
      };
    });
  };

  const resetGame = () => {
    setGameState({
      currentLevel: 1,
      score: 0,
      totalScore: 0,
      lives: 3,
      achievements: initialAchievements,
      completedLevels: [],
    });
  };

  const resetLevel = () => {
    setGameState(prev => ({
      ...prev,
      score: 0,
      lives: 3,
    }));
  };

  return {
    gameState,
    updateScore,
    loseLife,
    completeLevel,
    unlockAchievement,
    updateAchievementProgress,
    resetGame,
    resetLevel,
  };
};
