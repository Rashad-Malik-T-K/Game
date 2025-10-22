import { useState, useEffect } from 'react';
import { X, Target } from 'lucide-react';

interface AimTrainerProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function AimTrainer({ onComplete, onBack }: AimTrainerProps) {
  const [targets, setTargets] = useState<{ id: number; x: number; y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && score >= 10) {
      onComplete();
    }
  }, [timeLeft, gameStarted, score, onComplete]);

  useEffect(() => {
    if (gameStarted) {
      spawnTarget();
    }
  }, [gameStarted]);

  const spawnTarget = () => {
    const newTarget = {
      id: Date.now(),
      x: Math.random() * 80 + 5,
      y: Math.random() * 70 + 10
    };
    setTargets([newTarget]);
  };

  const handleTargetClick = (id: number) => {
    setScore(s => s + 1);
    setTargets(t => t.filter(target => target.id !== id));
    setTimeout(spawnTarget, 300);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Aim Trainer</h2>
            </div>
            <button onClick={onBack} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-slate-300 mb-6 text-lg">
            Click on the targets as quickly as possible!
          </p>
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-bold mb-3">Instructions:</h3>
            <ul className="text-slate-400 space-y-2">
              <li>• Click 10 targets within 15 seconds</li>
              <li>• New targets appear after each click</li>
              <li>• Fast reflexes required!</li>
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
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-700/50">
              <p className="text-slate-400 text-sm">Score</p>
              <p className="text-3xl font-bold text-cyan-400">{score}/10</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-700/50">
              <p className="text-slate-400 text-sm">Time</p>
              <p className="text-3xl font-bold text-orange-400">{timeLeft}s</p>
            </div>
          </div>
        </div>

        <div className="relative bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 h-[600px] overflow-hidden">
          {targets.map(target => (
            <button
              key={target.id}
              onClick={() => handleTargetClick(target.id)}
              className="absolute w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full border-4 border-white shadow-xl hover:scale-110 transition-transform cursor-crosshair"
              style={{ left: `${target.x}%`, top: `${target.y}%` }}
            >
              <div className="w-4 h-4 bg-white rounded-full mx-auto"></div>
            </button>
          ))}
        </div>

        {timeLeft === 0 && score < 10 && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
            <div className="bg-slate-800 rounded-2xl p-8 max-w-md text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Try Again!</h3>
              <p className="text-slate-400 mb-6">You need 10 hits to pass. You got {score}.</p>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setScore(0);
                    setTimeLeft(15);
                    setGameStarted(true);
                    spawnTarget();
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
