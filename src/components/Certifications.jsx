import { Calendar } from 'lucide-react';

const certs = [
  { title: 'Java Foundation', org: 'Oracle', year: '2025', color: 'from-red-500 to-orange-500', emoji: '☕' },
  { title: 'Mastering DSA using C and C++', org: 'Udemy', year: '2025', color: 'from-purple-500 to-indigo-500', emoji: '🔢' },
  { title: 'Complete Python Course', org: 'Udemy', year: '2025', color: 'from-blue-500 to-cyan-500', emoji: '🐍' },
  { title: 'C Training', org: 'IIT Bombay', year: '2024', color: 'from-green-500 to-teal-500', emoji: '💻' },
  { title: 'C++ Training', org: 'IIT Bombay', year: '2024', color: 'from-cyan-500 to-blue-500', emoji: '⚙️' },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Credentials</span>
        <h2 className="text-4xl font-black text-white mt-2">My <span className="gradient-text">Certifications</span></h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {certs.map(({ title, org, year, color, emoji }) => (
          <div key={title}
            className="glass rounded-2xl p-5 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1 hover:glow group flex gap-4 items-start">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
              {emoji}
            </div>
            <div>
              <h3 className="text-white font-semibold leading-snug">{title}</h3>
              <p className={`text-sm font-medium bg-gradient-to-r ${color} bg-clip-text text-transparent mt-0.5`}>{org}</p>
              <div className="flex items-center gap-1 text-slate-500 text-xs mt-1">
                <Calendar size={11} /> {year}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
