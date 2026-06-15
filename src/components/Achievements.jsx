import { Trophy, Star, Code } from 'lucide-react';

const achievements = [
  { icon: Trophy, text: 'Participated in Adya AI Hack N Thon 2025', color: 'from-yellow-500 to-orange-500', badge: 'Hackathon' },
  { icon: Star, text: 'Top 15 in Tech Sprint 2026', color: 'from-indigo-500 to-purple-500', badge: 'Competition' },
  { icon: Trophy, text: 'Participated in Queenathon 2026', color: 'from-pink-500 to-purple-500', badge: 'Hackathon' },
  { icon: Code, text: 'Solved 1078 problems on Skillrack', color: 'from-green-500 to-cyan-500', badge: 'Coding' },
  { icon: Code, text: 'Solved 70 problems on LeetCode', color: 'from-orange-500 to-yellow-400', badge: 'Coding' },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Milestones</span>
        <h2 className="text-4xl font-black text-white mt-2">My <span className="gradient-text">Achievements</span></h2>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        {achievements.map(({ icon: Icon, text, color, badge }, i) => (
          <div key={i}
            className="glass rounded-xl p-5 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:glow hover:-translate-x-1 group flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
              <Icon size={18} className="text-white" />
            </div>
            <p className="text-slate-300 flex-1">{text}</p>
            <span className={`hidden sm:block px-2.5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${color} text-white`}>
              {badge}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
