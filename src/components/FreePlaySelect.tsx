import React, { useState } from 'react';
import { PuzzleType } from '../types/game';
import { ArrowLeft, Play, Brain, Target, ListOrdered } from 'lucide-react';

interface FreePlaySelectProps {
  onStart: (type: PuzzleType, difficulty: number) => void;
  onBack: () => void;
}

const puzzleOptions: { type: PuzzleType; label: string; icon: React.ReactNode; description: string }[] = [
  { type: 'memory', label: 'Memory', icon: <Brain size={32} />, description: 'Match pairs of cards' },
  { type: 'pattern', label: 'Pattern', icon: <Target size={32} />, description: 'Recreate the pattern' },
  { type: 'sequence', label: 'Sequence', icon: <ListOrdered size={32} />, description: 'Repeat the sequence' },
];

export const FreePlaySelect: React.FC<FreePlaySelectProps> = ({ onStart, onBack }) => {
  const [selectedType, setSelectedType] = useState<PuzzleType>('memory');
  const [difficulty, setDifficulty] = useState(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-white hover:text-purple-400 transition-colors"
        >
          <ArrowLeft size={24} />
          <span className="text-xl font-semibold">Back</span>
        </button>

        <h1 className="text-5xl font-bold text-white mb-8">Free Play</h1>
        <p className="text-gray-400 text-lg mb-10">Choose a puzzle type and difficulty to play</p>

        <div className="grid grid-cols-3 gap-4 mb-10">
          {puzzleOptions.map(opt => (
            <button
              key={opt.type}
              onClick={() => setSelectedType(opt.type)}
              className={`rounded-2xl p-6 text-center transition-all transform hover:scale-105 ${
                selectedType === opt.type
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 shadow-lg shadow-purple-500/30'
                  : 'bg-gray-800/50 hover:bg-gray-700 border-2 border-gray-700'
              }`}
            >
              <div className="text-white mb-3 flex justify-center">{opt.icon}</div>
              <div className="text-white font-bold text-lg">{opt.label}</div>
              <div className="text-gray-400 text-sm mt-1">{opt.description}</div>
            </button>
          ))}
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 mb-10 shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <span className="text-white text-xl font-semibold">Difficulty</span>
            <span className="text-purple-400 text-2xl font-bold">{difficulty}</span>
          </div>
          <input
            type="range"
            min="1"
            max="4"
            value={difficulty}
            onChange={e => setDifficulty(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <div className="flex justify-between text-gray-500 text-sm mt-2">
            <span>Easy</span>
            <span>Hard</span>
          </div>
        </div>

        <button
          onClick={() => onStart(selectedType, difficulty)}
          className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-2xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center gap-3"
        >
          <Play size={28} />
          Start {puzzleOptions.find(o => o.type === selectedType)?.label} Puzzle
        </button>
      </div>
    </div>
  );
};
