import React, { useState, useEffect, useRef } from 'react';

interface SequencePuzzleProps {
  difficulty: number;
  onComplete: (sequenceLength: number) => void;
  onMistake: () => void;
}

const colors = [
  { name: 'red', class: 'bg-red-500', activeClass: 'bg-red-300' },
  { name: 'blue', class: 'bg-blue-500', activeClass: 'bg-blue-300' },
  { name: 'green', class: 'bg-green-500', activeClass: 'bg-green-300' },
  { name: 'yellow', class: 'bg-yellow-500', activeClass: 'bg-yellow-300' },
];

export const SequencePuzzle: React.FC<SequencePuzzleProps> = ({ difficulty, onComplete, onMistake }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const sequenceRef = useRef<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    startNewRound();
  }, []);

  const startNewRound = () => {
    const newSequence = [...sequenceRef.current, Math.floor(Math.random() * 4)];
    sequenceRef.current = newSequence;
    setSequence(newSequence);
    setPlayerSequence([]);
    setRound(prev => prev + 1);
    playSequence(newSequence);
  };

  const playSequence = async (seq: number[]) => {
    setIsPlaying(true);
    for (const colorIndex of seq) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setActiveButton(colorIndex);
      await new Promise(resolve => setTimeout(resolve, 400));
      setActiveButton(null);
    }
    setIsPlaying(false);
  };

  const handleColorClick = (colorIndex: number) => {
    if (isPlaying) return;

    const newPlayerSequence = [...playerSequence, colorIndex];
    setPlayerSequence(newPlayerSequence);

    setActiveButton(colorIndex);
    setTimeout(() => setActiveButton(null), 200);

    if (newPlayerSequence[newPlayerSequence.length - 1] !== sequence[newPlayerSequence.length - 1]) {
      onMistake();
      setTimeout(() => {
        sequenceRef.current = [];
        setSequence([]);
        setPlayerSequence([]);
        setRound(0);
        startNewRound();
      }, 1000);
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      if (sequence.length >= 5 + difficulty * 2) {
        setTimeout(() => onComplete(sequence.length), 500);
      } else {
        setTimeout(() => startNewRound(), 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-white text-2xl font-bold">
        Round: {round} | Sequence Length: {sequence.length}
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-md">
        {colors.map((color, index) => (
          <button
            key={color.name}
            onClick={() => handleColorClick(index)}
            disabled={isPlaying}
            className={`w-32 h-32 rounded-2xl transition-all duration-200 transform ${
              activeButton === index ? color.activeClass + ' scale-95' : color.class + ' hover:scale-105'
            } shadow-lg hover:shadow-xl disabled:opacity-50`}
          />
        ))}
      </div>

      <div className="text-white text-lg">
        {isPlaying ? 'Watch the sequence...' : 'Your turn!'}
      </div>
    </div>
  );
};
