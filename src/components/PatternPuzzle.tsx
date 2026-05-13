import React, { useState, useEffect } from 'react';
import { PatternCell } from '../types/game';

interface PatternPuzzleProps {
  difficulty: number;
  onComplete: () => void;
  onMistake: () => void;
}

export const PatternPuzzle: React.FC<PatternPuzzleProps> = ({ difficulty, onComplete, onMistake }) => {
  const gridSize = 3 + difficulty;
  const [pattern, setPattern] = useState<PatternCell[]>([]);
  const [playerPattern, setPlayerPattern] = useState<PatternCell[]>([]);
  const [showPattern, setShowPattern] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    initializePattern();
  }, [difficulty]);

  const initializePattern = () => {
    const totalCells = gridSize * gridSize;
    const activeCells = Math.floor(totalCells * (0.3 + difficulty * 0.1));
    
    const cells: PatternCell[] = Array.from({ length: totalCells }, (_, i) => ({
      id: i,
      isActive: false,
      isPlayerActive: false,
    }));

    const activeIndices = new Set<number>();
    while (activeIndices.size < activeCells) {
      activeIndices.add(Math.floor(Math.random() * totalCells));
    }

    activeIndices.forEach(index => {
      cells[index].isActive = true;
    });

    setPattern(cells);
    setPlayerPattern(cells.map(c => ({ ...c, isPlayerActive: false })));
    setShowPattern(true);
    setIsComplete(false);

    setTimeout(() => {
      setShowPattern(false);
    }, 2000 + difficulty * 500);
  };

  const handleCellClick = (cellId: number) => {
    if (showPattern || isComplete) return;

    setPlayerPattern(prev =>
      prev.map(cell =>
        cell.id === cellId ? { ...cell, isPlayerActive: !cell.isPlayerActive } : cell
      )
    );
  };

  const checkPattern = () => {
    const isCorrect = pattern.every(
      (cell, index) => cell.isActive === playerPattern[index].isPlayerActive
    );

    if (isCorrect) {
      setIsComplete(true);
      setTimeout(() => onComplete(), 500);
    } else {
      onMistake();
      setPlayerPattern(prev => prev.map(c => ({ ...c, isPlayerActive: false })));
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-white text-xl font-semibold">
        {showPattern ? 'Memorize the pattern!' : 'Recreate the pattern'}
      </div>
      
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          maxWidth: `${gridSize * 80}px`,
        }}
      >
        {(showPattern ? pattern : playerPattern).map(cell => (
          <button
            key={cell.id}
            onClick={() => handleCellClick(cell.id)}
            disabled={showPattern || isComplete}
            className={`aspect-square rounded-lg transition-all duration-300 transform ${
              showPattern
                ? cell.isActive
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 scale-105 shadow-lg'
                  : 'bg-gray-700'
                : cell.isPlayerActive
                ? 'bg-gradient-to-br from-blue-400 to-purple-500 scale-105 shadow-lg'
                : 'bg-gray-700 hover:bg-gray-600 hover:scale-105'
            }`}
          />
        ))}
      </div>

      {!showPattern && !isComplete && (
        <button
          onClick={checkPattern}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
        >
          Check Pattern
        </button>
      )}
    </div>
  );
};
