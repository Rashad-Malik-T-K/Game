import { Trophy, Gamepad2, Target, Users, Award, Star, Zap, TrendingUp } from 'lucide-react';

interface ResumeViewProps {
  score: number;
}

export default function ResumeView({ score }: ResumeViewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm rounded-2xl p-6 border border-green-500/50">
          <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-white mb-2">Challenge Completed!</h2>
          <p className="text-cyan-400 text-xl font-bold">Final Score: {score} points</p>
        </div>

        <header className="text-center mb-16">
          <div className="inline-block p-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-6 shadow-2xl shadow-cyan-500/20">
            <Gamepad2 className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
            Alex <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Chen</span>
          </h1>
          <p className="text-2xl text-slate-300 mb-3">Professional Esports Player</p>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Top-tier competitive gamer specializing in FPS and MOBA titles with 7+ years of tournament experience
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <span className="px-4 py-2 bg-slate-800 rounded-full text-cyan-400 text-sm font-medium border border-cyan-500/30">
              Grand Master Rank
            </span>
            <span className="px-4 py-2 bg-slate-800 rounded-full text-blue-400 text-sm font-medium border border-blue-500/30">
              Team Captain
            </span>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <section className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Achievements</h2>
            </div>
            <ul className="space-y-4">
              {[
                { title: 'World Championship 2024', desc: '1st Place - Valorant', color: 'from-yellow-400 to-orange-500' },
                { title: 'Regional Finals 2023', desc: '2nd Place - CS:GO', color: 'from-slate-300 to-slate-400' },
                { title: 'Spring Invitational 2023', desc: '1st Place - League of Legends', color: 'from-yellow-400 to-orange-500' },
                { title: 'Major Tournament Series', desc: 'Top 4 Finish - Multiple Titles', color: 'from-amber-600 to-amber-700' }
              ].map((achievement, index) => (
                <li key={index} className="flex items-start gap-3 group">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${achievement.color} mt-2 group-hover:scale-150 transition-transform`}></div>
                  <div>
                    <p className="text-white font-semibold">{achievement.title}</p>
                    <p className="text-slate-400 text-sm">{achievement.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Core Skills</h2>
            </div>
            <div className="space-y-5">
              {[
                { skill: 'Aim Precision', level: 98 },
                { skill: 'Game Sense', level: 95 },
                { skill: 'Team Coordination', level: 92 },
                { skill: 'Strategy & Tactics', level: 96 },
                { skill: 'Clutch Performance', level: 94 }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-200 font-medium">{item.skill}</span>
                    <span className="text-cyan-400 font-bold">{item.level}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Game Expertise</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Valorant', role: 'Duelist Main', rank: 'Radiant', hours: '4,200+' },
              { name: 'CS:GO', role: 'AWP Specialist', rank: 'Global Elite', hours: '5,800+' },
              { name: 'League of Legends', role: 'Mid/ADC', rank: 'Challenger', hours: '3,500+' },
              { name: 'Apex Legends', role: 'IGL', rank: 'Predator', hours: '2,100+' },
              { name: 'Overwatch 2', role: 'DPS Flex', rank: 'Grandmaster', hours: '2,800+' },
              { name: 'Fortnite', role: 'Competitive', rank: 'Champion', hours: '1,900+' }
            ].map((game, index) => (
              <div key={index} className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300">
                <h3 className="text-white font-bold text-lg mb-2">{game.name}</h3>
                <div className="space-y-1 text-sm">
                  <p className="text-slate-300"><span className="text-purple-400 font-semibold">Role:</span> {game.role}</p>
                  <p className="text-slate-300"><span className="text-purple-400 font-semibold">Rank:</span> {game.rank}</p>
                  <p className="text-slate-400"><span className="text-slate-500">Hours:</span> {game.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Team Experience</h2>
          </div>
          <div className="space-y-6">
            {[
              {
                team: 'Apex Esports',
                period: '2023 - Present',
                role: 'Team Captain & Primary AWPer',
                achievements: ['Led team to World Championship victory', 'Managed roster of 7 players', 'Developed team strategies and scrimmage schedules']
              },
              {
                team: 'Phoenix Gaming',
                period: '2021 - 2023',
                role: 'Main Duelist',
                achievements: ['Regional tournament finalist', 'Achieved 1.8 K/D ratio across tournaments', 'Collaborated with coaches on meta analysis']
              },
              {
                team: 'Digital Dynasty',
                period: '2019 - 2021',
                role: 'Substitute Player',
                achievements: ['Competed in local and online tournaments', 'Streamed gameplay to 50K+ followers', 'Developed competitive mindset and discipline']
              }
            ].map((exp, index) => (
              <div key={index} className="border-l-4 border-emerald-500 pl-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-xl font-bold text-white">{exp.team}</h3>
                  <span className="text-emerald-400 font-medium">{exp.period}</span>
                </div>
                <p className="text-slate-300 mb-3 font-medium">{exp.role}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-slate-400 flex items-start gap-2">
                      <Star className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Statistics & Metrics</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: 'Tournament Wins', value: '47', icon: Award },
              { label: 'Prize Money', value: '$285K', icon: Trophy },
              { label: 'Match Win Rate', value: '68%', icon: Target },
              { label: 'Stream Followers', value: '125K', icon: Users }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
                <stat.icon className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/30 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Compete</h2>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Available for team tryouts, sponsorship opportunities, and tournament participation.
            Open to coaching and content creation collaborations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105">
              Contact Me
            </button>
            <button className="px-8 py-3 bg-slate-800 text-white font-semibold rounded-xl border border-slate-600 hover:border-cyan-500 transition-all duration-300 hover:scale-105">
              View Highlights
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
