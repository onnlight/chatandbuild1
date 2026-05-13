import React, { useState, useEffect } from 'react';
import { MainMenu } from './components/MainMenu';
import { GameScreen } from './components/GameScreen';
import { AchievementsScreen } from './components/AchievementsScreen';
import { LevelSelectScreen } from './components/LevelSelectScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { LevelCompleteScreen } from './components/LevelCompleteScreen';
import { FreePlaySelect } from './components/FreePlaySelect';
import { FreePlayGame } from './components/FreePlayGame';
import { useGameState } from './hooks/useGameState';
import { PuzzleType } from './types/game';
import { levels } from './data/levels';

type Screen = 'menu' | 'game' | 'achievements' | 'levels' | 'gameOver' | 'levelComplete' | 'freeplay' | 'freeplayGame';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('menu');
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [levelScore, setLevelScore] = useState(0);
  const [timeBonus, setTimeBonus] = useState(0);
  const [freeplayType, setFreeplayType] = useState<PuzzleType>('memory');
  const [freeplayDifficulty, setFreeplayDifficulty] = useState(1);
  
  const {
    gameState,
    updateScore,
    loseLife,
    completeLevel,
    unlockAchievement,
    updateAchievementProgress,
    resetGame,
    resetLevel,
  } = useGameState();

  useEffect(() => {
    checkAchievements();
  }, [gameState]);

  const checkAchievements = () => {
    if (gameState.completedLevels.length === 1 && !gameState.achievements.find(a => a.id === 'first_win')?.unlocked) {
      unlockAchievement('first_win');
    }

    if (gameState.totalScore >= 1000 && !gameState.achievements.find(a => a.id === 'high_scorer')?.unlocked) {
      unlockAchievement('high_scorer');
    }

    if (gameState.completedLevels.length === 10 && !gameState.achievements.find(a => a.id === 'completionist')?.unlocked) {
      unlockAchievement('completionist');
    }

    updateAchievementProgress('high_scorer', gameState.totalScore);
    updateAchievementProgress('completionist', gameState.completedLevels.length);
  };

  const handleStartGame = () => {
    setSelectedLevel(gameState.currentLevel);
    resetLevel();
    setCurrentScreen('game');
  };

  const handleSelectLevel = (levelId: number) => {
    setSelectedLevel(levelId);
    resetLevel();
    setCurrentScreen('game');
  };

  const handleLevelComplete = (timeRemaining: number, levelBaseScore: number) => {
    const bonus = Math.floor(timeRemaining * 10);
    setLevelScore(levelBaseScore);
    setTimeBonus(bonus);
    completeLevel(selectedLevel, timeRemaining);
    setCurrentScreen('levelComplete');
  };

  const handleGameOver = () => {
    setCurrentScreen('gameOver');
  };

  const handleNextLevel = () => {
    if (selectedLevel < 10) {
      setSelectedLevel(selectedLevel + 1);
      resetLevel();
      setCurrentScreen('game');
    } else {
      setCurrentScreen('menu');
    }
  };

  const handleRetry = () => {
    resetLevel();
    setCurrentScreen('game');
  };

  const handleAchievementUnlock = (achievementId: string, progress?: number) => {
    if (progress !== undefined) {
      const achievement = gameState.achievements.find(a => a.id === achievementId);
      if (achievement) {
        const newProgress = achievement.progress + progress;
        updateAchievementProgress(achievementId, newProgress);
        if (newProgress >= achievement.target && !achievement.unlocked) {
          unlockAchievement(achievementId);
        }
      }
    } else {
      unlockAchievement(achievementId);
    }
  };

  const currentLevel = levels.find(l => l.id === selectedLevel);

  return (
    <>
      {currentScreen === 'menu' && (
        <MainMenu
          gameState={gameState}
          onStartGame={handleStartGame}
          onShowAchievements={() => setCurrentScreen('achievements')}
          onShowLevels={() => setCurrentScreen('levels')}
          onFreePlay={() => setCurrentScreen('freeplay')}
          onResetGame={() => {
            if (confirm('Are you sure you want to reset all progress?')) {
              resetGame();
            }
          }}
        />
      )}

      {currentScreen === 'freeplay' && (
        <FreePlaySelect
          onStart={(type, difficulty) => {
            setFreeplayType(type);
            setFreeplayDifficulty(difficulty);
            setCurrentScreen('freeplayGame');
          }}
          onBack={() => setCurrentScreen('menu')}
        />
      )}

      {currentScreen === 'freeplayGame' && (
        <FreePlayGame
          puzzleType={freeplayType}
          difficulty={freeplayDifficulty}
          onBack={() => setCurrentScreen('freeplay')}
        />
      )}

      {currentScreen === 'game' && currentLevel && (
        <GameScreen
          level={currentLevel}
          lives={gameState.lives}
          score={gameState.score}
          onComplete={handleLevelComplete}
          onGameOver={handleGameOver}
          onLoseLife={loseLife}
          onScoreUpdate={updateScore}
          onAchievement={handleAchievementUnlock}
        />
      )}

      {currentScreen === 'achievements' && (
        <AchievementsScreen
          achievements={gameState.achievements}
          onBack={() => setCurrentScreen('menu')}
        />
      )}

      {currentScreen === 'levels' && (
        <LevelSelectScreen
          levels={levels}
          completedLevels={gameState.completedLevels}
          currentLevel={gameState.currentLevel}
          onSelectLevel={handleSelectLevel}
          onBack={() => setCurrentScreen('menu')}
        />
      )}

      {currentScreen === 'gameOver' && (
        <GameOverScreen
          score={gameState.score}
          onRetry={handleRetry}
          onMainMenu={() => setCurrentScreen('menu')}
        />
      )}

      {currentScreen === 'levelComplete' && (
        <LevelCompleteScreen
          level={selectedLevel}
          score={levelScore}
          timeBonus={timeBonus}
          onNextLevel={handleNextLevel}
          onMainMenu={() => setCurrentScreen('menu')}
        />
      )}
    </>
  );
}

export default App;
