import { useState, useEffect } from 'react';
import { X, Grid3x3 } from 'lucide-react';

interface PatternRecognitionProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function PatternRecognition({ onComplete, onBack }: PatternRecognitionProps) {
  const [pattern, setPattern] = useState<number[]>([]);
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [showPattern, setShowPattern] = useState(false);
  const [round, setRound] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameState, setGameState] = useState<'memorize' | 'input' | 'correct' | 'wrong'>('memorize');

  const generatePattern = (length: number) => {
    const newPattern: number[] = [];
    for (let i = 0; i < length; i++) {
      newPattern.push(Math.floor(Math.random() * 9));
    }
    return newPattern;
  };

  useEffect(() => {
    if (gameStarted && round <= 5) {
      const newPattern = generatePattern(round + 2);
      setPattern(newPattern);
      setUserPattern([]);
      setShowPattern(true);
      setGameState('memorize');

      setTimeout(() => {
        setShowPattern(false);
        setGameState('input');
      }, (round + 2) * 1000);
    }
  }, [round, gameStarted]);

  const handleCellClick = (index: number) => {
    if (gameState !== 'input') return;

    const newUserPattern = [...userPattern, index];
    setUserPattern(newUserPattern);

    if (newUserPattern[newUserPattern.length - 1] !== pattern[newUserPattern.length - 1]) {
      setGameState('wrong');
      setTimeout(() => {
        setGameStarted(false);
        setRound(1);
      }, 1500);
      return;
    }

    if (newUserPattern.length === pattern.length) {
      setGameState('correct');
      if (round === 5) {
        setTimeout(onComplete, 1500);
      } else {
        setTimeout(() => {
          setRound(r => r + 1);
        }, 1500);
      }
    }
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl">
                <Grid3x3 className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Pattern Recognition</h2>
            </div>
            <button onClick={onBack} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-slate-300 mb-6 text-lg">
            Memorize and repeat the pattern!
          </p>
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-bold mb-3">Instructions:</h3>
            <ul className="text-slate-400 space-y-2">
              <li>• Watch the highlighted pattern carefully</li>
              <li>• Click the cells in the same order</li>
              <li>• Complete 5 rounds with increasing difficulty</li>
            </ul>
          </div>
          {gameState === 'wrong' && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6">
              <p className="text-red-400 font-bold">Wrong pattern! Try again.</p>
            </div>
          )}
          <button
            onClick={() => setGameStarted(true)}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-xl transition-all"
          >
            {gameState === 'wrong' ? 'Retry Challenge' : 'Start Challenge'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">Pattern Recognition</h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-700/50">
            <p className="text-slate-400 text-sm">Round</p>
            <p className="text-2xl font-bold text-orange-400">{round}/5</p>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 mb-6">
          {gameState === 'memorize' && (
            <p className="text-center text-xl text-cyan-400 font-bold mb-6">Memorize the pattern...</p>
          )}
          {gameState === 'input' && (
            <p className="text-center text-xl text-white font-bold mb-6">
              Repeat the pattern ({userPattern.length}/{pattern.length})
            </p>
          )}
          {gameState === 'correct' && (
            <p className="text-center text-xl text-green-400 font-bold mb-6">Correct!</p>
          )}
          {gameState === 'wrong' && (
            <p className="text-center text-xl text-red-400 font-bold mb-6">Wrong!</p>
          )}

          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, index) => (
              <button
                key={index}
                onClick={() => handleCellClick(index)}
                disabled={gameState !== 'input'}
                className={`aspect-square rounded-2xl text-4xl font-bold transition-all duration-300 ${
                  showPattern && pattern.includes(index)
                    ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white scale-110 shadow-xl shadow-orange-500/50'
                    : userPattern.includes(index)
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-700 text-slate-600'
                } ${gameState === 'input' ? 'cursor-pointer' : 'cursor-not-allowed'}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
