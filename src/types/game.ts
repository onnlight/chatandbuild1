export type PuzzleType = 'memory' | 'pattern' | 'sequence';

export interface Level {
  id: number;
  type: PuzzleType;
  difficulty: number;
  timeLimit: number;
  targetScore: number;
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  target: number;
}

export interface GameState {
  currentLevel: number;
  score: number;
  totalScore: number;
  lives: number;
  achievements: Achievement[];
  completedLevels: number[];
}

export interface MemoryCard {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface PatternCell {
  id: number;
  isActive: boolean;
  isPlayerActive: boolean;
}
