import { useState, useEffect } from 'react';
import GameInterface from './components/GameInterface';
import ResumeView from './components/ResumeView';

function App() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'completed'>('intro');
  const [unlockedSections, setUnlockedSections] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const handleStartGame = () => {
    setGameState('playing');
  };

  const handleUnlockSection = (section: string, points: number) => {
    if (!unlockedSections.includes(section)) {
      setUnlockedSections(prev => [...prev, section]);
      setScore(prev => prev + points);
    }
  };

  useEffect(() => {
    if (unlockedSections.length >= 6) {
      setGameState('completed');
    }
  }, [unlockedSections]);

  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <div className="text-center max-w-2xl">
          <div className="mb-8 inline-block p-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl shadow-2xl shadow-cyan-500/30 animate-pulse">
            <h1 className="text-8xl">🎮</h1>
          </div>
          <h1 className="text-6xl font-bold text-white mb-6">
            Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Challenge</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Complete gaming challenges to unlock sections of my professional resume.
            Test your skills and discover my achievements!
          </p>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">How to Play</h2>
            <ul className="text-left text-slate-300 space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 font-bold">1.</span>
                Complete 6 mini-challenges to unlock resume sections
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 font-bold">2.</span>
                Each challenge tests different gaming skills
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-400 font-bold">3.</span>
                Unlock all sections to view the complete resume
              </li>
            </ul>
          </div>
          <button
            onClick={handleStartGame}
            className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xl font-bold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-110"
          >
            Start Challenge
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'completed') {
    return <ResumeView score={score} />;
  }

  return (
    <GameInterface
      unlockedSections={unlockedSections}
      onUnlockSection={handleUnlockSection}
      score={score}
    />
  );
}

export default App;
