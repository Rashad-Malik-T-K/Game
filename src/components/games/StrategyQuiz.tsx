import { useState } from 'react';
import { X, Brain } from 'lucide-react';

interface StrategyQuizProps {
  onComplete: () => void;
  onBack: () => void;
}

const questions = [
  {
    question: 'In a 5v5 tactical shooter, your team is down 2 players. What is the best strategy?',
    options: ['Rush the objective', 'Play for time and information', 'Split up to cover more ground', 'Save weapons for next round'],
    correct: 3
  },
  {
    question: 'When should you rotate in a MOBA game?',
    options: ['Only when your lane is pushed', 'When objectives are spawning', 'Never leave your lane', 'After every kill'],
    correct: 1
  },
  {
    question: 'What is the most important aspect of team communication?',
    options: ['Calling out enemy positions', 'Discussing strategy before match', 'Clear, concise callouts', 'Blaming teammates for mistakes'],
    correct: 2
  },
  {
    question: 'In a clutch 1v3 situation, what should be your priority?',
    options: ['Rush all enemies', 'Use utility to separate fights', 'Hide until time runs out', 'Ask teammates what to do'],
    correct: 1
  },
  {
    question: 'What defines a good team composition?',
    options: ['All players pick their favorite characters', 'Balance of roles and synergy', 'Copying pro team strategies exactly', 'Most damage dealers possible'],
    correct: 1
  }
];

export default function StrategyQuiz({ onComplete, onBack }: StrategyQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);

    if (index === questions[currentQuestion].correct) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(c => c + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
        if (score + (index === questions[currentQuestion].correct ? 1 : 0) >= 4) {
          setTimeout(onComplete, 2000);
        }
      }
    }, 1500);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Strategy Quiz</h2>
            </div>
            <button onClick={onBack} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-slate-300 mb-6 text-lg">
            Test your gaming strategy knowledge!
          </p>
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-bold mb-3">Instructions:</h3>
            <ul className="text-slate-400 space-y-2">
              <li>• Answer 5 strategy questions</li>
              <li>• Get at least 4 correct to pass</li>
              <li>• Think like a pro player</li>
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

  if (showResult) {
    const passed = score >= 4;
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${
        passed ? 'bg-gradient-to-br from-green-900 via-emerald-800 to-green-900' : 'bg-gradient-to-br from-red-900 via-red-800 to-red-900'
      }`}>
        <div className="text-center">
          <Brain className={`w-24 h-24 mx-auto mb-6 ${passed ? 'text-yellow-400' : 'text-red-400'}`} />
          <h2 className="text-5xl font-bold text-white mb-4">
            {passed ? 'Strategic Genius!' : 'Try Again!'}
          </h2>
          <p className="text-2xl text-white mb-6">Score: {score}/5</p>
          {!passed && (
            <button
              onClick={() => {
                setCurrentQuestion(0);
                setScore(0);
                setShowResult(false);
                setSelectedAnswer(null);
                setGameStarted(false);
              }}
              className="px-8 py-3 bg-white text-red-900 font-bold rounded-xl hover:bg-slate-100 transition-all"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">Strategy Quiz</h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl px-6 py-3 border border-slate-700/50">
            <p className="text-slate-400 text-sm">Question</p>
            <p className="text-2xl font-bold text-pink-400">{currentQuestion + 1}/5</p>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <h3 className="text-2xl text-white font-bold mb-8">{question.question}</h3>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`w-full p-6 rounded-xl text-left text-lg font-medium transition-all ${
                  selectedAnswer === null
                    ? 'bg-slate-900 hover:bg-slate-700 text-white hover:border-cyan-500 border border-slate-700'
                    : selectedAnswer === index
                    ? index === question.correct
                      ? 'bg-green-500 text-white border-2 border-green-400'
                      : 'bg-red-500 text-white border-2 border-red-400'
                    : index === question.correct
                    ? 'bg-green-500 text-white border-2 border-green-400'
                    : 'bg-slate-900 text-slate-500 border border-slate-700'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
