import { useState, useEffect } from 'react';
import { X, Zap } from 'lucide-react';

interface ReactionTestProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function ReactionTest({ onComplete, onBack }: ReactionTestProps) {
  const [gameState, setGameState] = useState<'intro' | 'waiting' | 'ready' | 'clicked' | 'success'>('intro');
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [startTime, setStartTime] = useState(0);
  const [round, setRound] = useState(0);

  const startGame = () => {
    setGameState('waiting');
    const delay = Math.random() * 3000 + 2000;
    setTimeout(() => {
      setGameState('ready');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === 'ready') {
      const reactionTime = Date.now() - startTime;
      const newTimes = [...reactionTimes, reactionTime];
      setReactionTimes(newTimes);
      setGameState('clicked');

      if (newTimes.length >= 5) {
        const avgTime = newTimes.reduce((a, b) => a + b, 0) / newTimes.length;
        if (avgTime < 500) {
          setTimeout(() => setGameState('success'), 1000);
          setTimeout(onComplete, 2000);
        } else {
          setTimeout(() => {
            setReactionTimes([]);
            setRound(0);
            setGameState('intro');
          }, 2000);
        }
      } else {
        setTimeout(() => {
          setRound(r => r + 1);
          startGame();
        }, 1500);
      }
    } else if (gameState === 'waiting') {
      setGameState('intro');
      setReactionTimes([]);
      setRound(0);
    }
  };

  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Reaction Test</h2>
            </div>
            <button onClick={onBack} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-slate-300 mb-6 text-lg">
            Test your lightning-fast reflexes!
          </p>
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-bold mb-3">Instructions:</h3>
            <ul className="text-slate-400 space-y-2">
              <li>• Wait for the screen to turn green</li>
              <li>• Click as fast as possible when it does</li>
              <li>• Complete 5 rounds with average time under 500ms</li>
              <li>• Clicking too early resets your progress</li>
            </ul>
          </div>
          {reactionTimes.length > 0 && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6">
              <p className="text-red-400 font-bold">Too slow! Average: {Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)}ms</p>
              <p className="text-slate-400 text-sm">You need an average under 500ms to pass</p>
            </div>
          )}
          <button
            onClick={() => {
              setReactionTimes([]);
              setRound(0);
              startGame();
            }}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:shadow-xl transition-all"
          >
            Start Challenge
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-green-900 flex items-center justify-center p-6">
        <div className="text-center">
          <Zap className="w-24 h-24 text-yellow-400 mx-auto mb-6 animate-pulse" />
          <h2 className="text-5xl font-bold text-white mb-4">Lightning Fast!</h2>
          <p className="text-2xl text-emerald-400">
            Average: {Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)}ms
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 cursor-pointer transition-all duration-300 ${
        gameState === 'waiting'
          ? 'bg-red-600'
          : gameState === 'ready'
          ? 'bg-green-500'
          : 'bg-slate-800'
      }`}
      onClick={handleClick}
    >
      <div className="text-center">
        {gameState === 'waiting' && (
          <>
            <h2 className="text-6xl font-bold text-white mb-4">Wait...</h2>
            <p className="text-2xl text-white/80">Round {round + 1} of 5</p>
          </>
        )}
        {gameState === 'ready' && (
          <>
            <h2 className="text-6xl font-bold text-white mb-4 animate-pulse">Click Now!</h2>
            <p className="text-2xl text-white/80">Round {round + 1} of 5</p>
          </>
        )}
        {gameState === 'clicked' && (
          <>
            <h2 className="text-6xl font-bold text-white mb-4">{Date.now() - startTime}ms</h2>
            <p className="text-2xl text-slate-400">
              Average: {Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)}ms
            </p>
            <p className="text-xl text-slate-500 mt-2">Round {round + 1} of 5</p>
          </>
        )}
      </div>
    </div>
  );
}
