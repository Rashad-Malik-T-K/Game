import { useState, useEffect } from 'react';
import { X, Keyboard } from 'lucide-react';

interface TypingChallengeProps {
  onComplete: () => void;
  onBack: () => void;
}

const sentences = [
  'The quick brown fox jumps over the lazy dog',
  'Gaming requires focus precision and dedication',
  'Practice makes perfect in competitive esports',
  'Team coordination is key to victory'
];

export default function TypingChallenge({ onComplete, onBack }: TypingChallengeProps) {
  const [currentSentence, setCurrentSentence] = useState('');
  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [gameStarted, setGameStarted] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (gameStarted && !currentSentence) {
      setCurrentSentence(sentences[Math.floor(Math.random() * sentences.length)]);
    }
  }, [gameStarted, currentSentence]);

  useEffect(() => {
    if (input.length === 1 && !startTime) {
      setStartTime(Date.now());
    }

    if (input === currentSentence) {
      const timeElapsed = (Date.now() - (startTime || Date.now())) / 1000 / 60;
      const words = currentSentence.split(' ').length;
      const calculatedWpm = Math.round(words / timeElapsed);
      setWpm(calculatedWpm);

      let correct = 0;
      for (let i = 0; i < input.length; i++) {
        if (input[i] === currentSentence[i]) correct++;
      }
      const calculatedAccuracy = Math.round((correct / currentSentence.length) * 100);
      setAccuracy(calculatedAccuracy);

      if (calculatedWpm >= 40 && calculatedAccuracy >= 90) {
        setCompleted(true);
        setTimeout(onComplete, 2000);
      } else {
        setTimeout(() => {
          setInput('');
          setStartTime(null);
          setCurrentSentence(sentences[Math.floor(Math.random() * sentences.length)]);
        }, 2000);
      }
    }
  }, [input, currentSentence, startTime, onComplete]);

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl">
                <Keyboard className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Typing Speed</h2>
            </div>
            <button onClick={onBack} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-slate-300 mb-6 text-lg">
            Demonstrate your typing prowess!
          </p>
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-bold mb-3">Instructions:</h3>
            <ul className="text-slate-400 space-y-2">
              <li>• Type the sentence exactly as shown</li>
              <li>• Achieve 40+ WPM and 90%+ accuracy</li>
              <li>• Speed and precision both matter</li>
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

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-green-900 flex items-center justify-center p-6">
        <div className="text-center">
          <Keyboard className="w-24 h-24 text-yellow-400 mx-auto mb-6 animate-pulse" />
          <h2 className="text-5xl font-bold text-white mb-4">Impressive!</h2>
          <div className="flex gap-8 justify-center text-2xl">
            <div>
              <p className="text-emerald-400 font-bold">{wpm} WPM</p>
              <p className="text-slate-300 text-lg">Speed</p>
            </div>
            <div>
              <p className="text-emerald-400 font-bold">{accuracy}%</p>
              <p className="text-slate-300 text-lg">Accuracy</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 mb-6">
          <p className="text-3xl text-slate-300 mb-8 font-mono text-center leading-relaxed">
            {currentSentence.split('').map((char, index) => (
              <span
                key={index}
                className={
                  index < input.length
                    ? input[index] === char
                      ? 'text-green-400'
                      : 'text-red-400 bg-red-400/20'
                    : index === input.length
                    ? 'text-white bg-cyan-500/50'
                    : 'text-slate-500'
                }
              >
                {char}
              </span>
            ))}
          </p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-6 py-4 bg-slate-900 text-white text-xl rounded-xl border border-slate-700 focus:border-cyan-500 focus:outline-none font-mono"
            placeholder="Start typing..."
            autoFocus
          />
        </div>

        {input === currentSentence && (wpm < 40 || accuracy < 90) && (
          <div className="bg-orange-500/20 border border-orange-500/50 rounded-xl p-6 text-center">
            <p className="text-orange-400 font-bold text-xl mb-2">Not quite there!</p>
            <div className="flex justify-center gap-8 text-lg">
              <div>
                <p className="text-white font-bold">{wpm} WPM</p>
                <p className="text-slate-400 text-sm">{wpm < 40 ? 'Need 40+' : 'Good!'}</p>
              </div>
              <div>
                <p className="text-white font-bold">{accuracy}%</p>
                <p className="text-slate-400 text-sm">{accuracy < 90 ? 'Need 90%+' : 'Good!'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
