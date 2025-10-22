import { useState } from 'react';
import { Trophy, Target, Zap, Users, Award, TrendingUp, Lock } from 'lucide-react';
import AimTrainer from './games/AimTrainer';
import ReactionTest from './games/ReactionTest';
import MemoryGame from './games/MemoryGame';
import TypingChallenge from './games/TypingChallenge';
import PatternRecognition from './games/PatternRecognition';
import StrategyQuiz from './games/StrategyQuiz';

interface GameInterfaceProps {
  unlockedSections: string[];
  onUnlockSection: (section: string, points: number) => void;
  score: number;
}

const challenges = [
  { id: 'achievements', name: 'Aim Trainer', icon: Trophy, component: AimTrainer, color: 'from-yellow-400 to-orange-500', points: 150 },
  { id: 'skills', name: 'Reaction Test', icon: Zap, component: ReactionTest, color: 'from-cyan-400 to-blue-500', points: 200 },
  { id: 'games', name: 'Memory Challenge', icon: Target, component: MemoryGame, color: 'from-purple-400 to-purple-600', points: 250 },
  { id: 'experience', name: 'Typing Speed', icon: Users, component: TypingChallenge, color: 'from-emerald-400 to-emerald-600', points: 180 },
  { id: 'stats', name: 'Pattern Recognition', icon: Award, component: PatternRecognition, color: 'from-orange-400 to-red-500', points: 220 },
  { id: 'contact', name: 'Strategy Quiz', icon: TrendingUp, component: StrategyQuiz, color: 'from-pink-400 to-rose-500', points: 200 }
];

export default function GameInterface({ unlockedSections, onUnlockSection, score }: GameInterfaceProps) {
  const [activeChallenge, setActiveChallenge] = useState<string | null>(null);

  const handleChallengeComplete = (challengeId: string, points: number) => {
    onUnlockSection(challengeId, points);
    setActiveChallenge(null);
  };

  const ActiveGame = activeChallenge
    ? challenges.find(c => c.id === activeChallenge)?.component
    : null;

  if (ActiveGame) {
    const challenge = challenges.find(c => c.id === activeChallenge)!;
    return (
      <ActiveGame
        onComplete={() => handleChallengeComplete(challenge.id, challenge.points)}
        onBack={() => setActiveChallenge(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Resume Challenge</h1>
            <p className="text-slate-400">Complete challenges to unlock resume sections</p>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-sm">Total Score</p>
            <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {score}
            </p>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Progress</h2>
            <span className="text-cyan-400 font-semibold">{unlockedSections.length} / 6 Sections Unlocked</span>
          </div>
          <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500 ease-out"
              style={{ width: `${(unlockedSections.length / 6) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge) => {
            const Icon = challenge.icon;
            const isUnlocked = unlockedSections.includes(challenge.id);

            return (
              <div
                key={challenge.id}
                className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 ${
                  isUnlocked
                    ? 'border-green-500/50 shadow-xl shadow-green-500/20'
                    : 'border-slate-700/50 hover:border-cyan-500/50 cursor-pointer hover:scale-105'
                }`}
                onClick={() => !isUnlocked && setActiveChallenge(challenge.id)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 bg-gradient-to-br ${challenge.color} rounded-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {isUnlocked ? (
                    <div className="flex items-center gap-2 text-green-400">
                      <Trophy className="w-5 h-5" />
                      <span className="font-bold text-sm">Completed</span>
                    </div>
                  ) : (
                    <Lock className="w-5 h-5 text-slate-500" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{challenge.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  {isUnlocked ? 'Section unlocked!' : 'Complete to unlock resume section'}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-400 font-semibold text-sm">+{challenge.points} pts</span>
                  {!isUnlocked && (
                    <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all">
                      Start
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {unlockedSections.length === 6 && (
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-2xl p-8 border border-green-500/50">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">All Challenges Complete!</h2>
              <p className="text-slate-300 mb-6">You've unlocked the full resume. Click below to view it.</p>
              <p className="text-2xl font-bold text-cyan-400 mb-6">Final Score: {score}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
