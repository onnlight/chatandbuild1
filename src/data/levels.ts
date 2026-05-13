import { Level } from '../types/game';

export const levels: Level[] = [
  { id: 1, type: 'memory', difficulty: 1, timeLimit: 60, targetScore: 100, completed: false },
  { id: 2, type: 'pattern', difficulty: 1, timeLimit: 45, targetScore: 150, completed: false },
  { id: 3, type: 'sequence', difficulty: 1, timeLimit: 50, targetScore: 120, completed: false },
  { id: 4, type: 'memory', difficulty: 2, timeLimit: 50, targetScore: 200, completed: false },
  { id: 5, type: 'pattern', difficulty: 2, timeLimit: 40, targetScore: 250, completed: false },
  { id: 6, type: 'sequence', difficulty: 2, timeLimit: 45, targetScore: 220, completed: false },
  { id: 7, type: 'memory', difficulty: 3, timeLimit: 45, targetScore: 300, completed: false },
  { id: 8, type: 'pattern', difficulty: 3, timeLimit: 35, targetScore: 350, completed: false },
  { id: 9, type: 'sequence', difficulty: 3, timeLimit: 40, targetScore: 320, completed: false },
  { id: 10, type: 'memory', difficulty: 4, timeLimit: 40, targetScore: 400, completed: false },
];
