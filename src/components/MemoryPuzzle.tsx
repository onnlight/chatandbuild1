import React, { useState, useEffect } from 'react';
import { MemoryCard } from '../types/game';

interface MemoryPuzzleProps {
  difficulty: number;
  onComplete: (mistakes: number) => void;
  onMistake: () => void;
}

const emojis = ['🎮', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺', '🎻', '🎲', '🎰', '🏆', '🏅', '⚽', '🏀', '🎾', '🏐'];

export const MemoryPuzzle: React.FC<MemoryPuzzleProps> = ({ difficulty, onComplete, onMistake }) => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [mistakes, setMistakes] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const pairCount = 4 + difficulty * 2;

  useEffect(() => {
    initializeCards();
  }, [difficulty]);

  useEffect(() => {
    if (matchedPairs === pairCount) {
      setTimeout(() => onComplete(mistakes), 500);
    }
  }, [matchedPairs, pairCount]);

  const initializeCards = () => {
    const selectedEmojis = emojis.slice(0, pairCount);
    const cardPairs = [...selectedEmojis, ...selectedEmojis];
    const shuffled = cardPairs
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMistakes(0);
  };

  const handleCardClick = (cardId: number) => {
    if (isChecking || flippedCards.length >= 2 || flippedCards.includes(cardId)) return;

    const card = cards.find(c => c.id === cardId);
    if (card?.isMatched) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setIsChecking(true);
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard?.value === secondCard?.value) {
        setTimeout(() => {
          setCards(prev =>
            prev.map(c =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
            )
          );
          setMatchedPairs(prev => prev + 1);
          setFlippedCards([]);
          setIsChecking(false);
        }, 600);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
          setIsChecking(false);
          setMistakes(prev => prev + 1);
          onMistake();
        }, 1000);
      }
    }
  };

  const gridCols = pairCount <= 6 ? 'grid-cols-4' : pairCount <= 8 ? 'grid-cols-4' : 'grid-cols-6';

  return (
    <div className="flex flex-col items-center gap-6">
      <div className={`grid ${gridCols} gap-3 max-w-2xl`}>
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            disabled={isChecking || card.isMatched}
            className={`aspect-square rounded-xl text-4xl font-bold transition-all duration-300 transform ${
              flippedCards.includes(card.id) || card.isMatched
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 scale-105 shadow-lg'
                : 'bg-gradient-to-br from-gray-700 to-gray-800 hover:scale-105 hover:shadow-md'
            } ${card.isMatched ? 'opacity-50' : ''}`}
          >
            {flippedCards.includes(card.id) || card.isMatched ? card.value : '?'}
          </button>
        ))}
      </div>
      <div className="text-white text-lg">
        Pairs Found: {matchedPairs} / {pairCount} | Mistakes: {mistakes}
      </div>
    </div>
  );
};
