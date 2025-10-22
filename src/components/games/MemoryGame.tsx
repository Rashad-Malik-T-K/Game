import { useState, useEffect } from 'react';
import { X, Brain } from 'lucide-react';

interface MemoryGameProps {
  onComplete: () => void;
  onBack: () => void;
}

const emojis = ['🎮', '🎯', '⚡', '🏆', '🎪', '🚀', '💎', '🌟'];

export default function MemoryGame({ onComplete, onBack }: MemoryGameProps) {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (gameStarted) {
      const shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
      setCards(shuffled);
    }
  }, [gameStarted]);

  useEffect(() => {
    if (flipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = flipped;
      if (cards[first] === cards[second]) {
        setMatched(m => [...m, first, second]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  }, [flipped, cards]);

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0 && moves <= 20) {
      setTimeout(onComplete, 1000);
    }
  }, [matched, cards, moves, onComplete]);

  const handleCardClick = (index: number) => {
    if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(index)) {
      setFlipped([...flipped, index]);
    }
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Memory Challenge</h2>
            </div>
            <button onClick={onBack} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-slate-300 mb-6 text-lg">
            Match all pairs to prove your memory skills!
          </p>
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-bold mb-3">Instructions:</h3>
            <ul className="text-slate-400 space-y-2">
              <li>• Click cards to flip them over</li>
              <li>• Match all pairs in 20 moves or less</li>
              <li>• Remember card positions carefully</li>
            </ul>
          </div>
          <button
            onClick={() => setGameStarted(true)}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-xl transition-all"
          >
            Start Challenge
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">Memory Challenge</h2>
          <div className="flex gap-4">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-700/50">
              <p className="text-slate-400 text-sm">Moves</p>
              <p className="text-2xl font-bold text-cyan-400">{moves}/20</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-700/50">
              <p className="text-slate-400 text-sm">Matched</p>
              <p className="text-2xl font-bold text-purple-400">{matched.length / 2}/{emojis.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {cards.map((card, index) => (
            <button
              key={index}
              onClick={() => handleCardClick(index)}
              disabled={flipped.includes(index) || matched.includes(index)}
              className={`aspect-square rounded-2xl text-5xl font-bold transition-all duration-300 transform hover:scale-105 ${
                flipped.includes(index) || matched.includes(index)
                  ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              {flipped.includes(index) || matched.includes(index) ? card : '?'}
            </button>
          ))}
        </div>

        {moves > 20 && matched.length < cards.length && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
            <div className="bg-slate-800 rounded-2xl p-8 max-w-md text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Out of Moves!</h3>
              <p className="text-slate-400 mb-6">You need to match all pairs in 20 moves or less.</p>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setMoves(0);
                    setFlipped([]);
                    setMatched([]);
                    setGameStarted(true);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl"
                >
                  Retry
                </button>
                <button
                  onClick={onBack}
                  className="flex-1 py-3 bg-slate-700 text-white font-bold rounded-xl"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
