import { User, Zap, Globe, Trophy } from 'lucide-react';

const highlights = [
  { icon: Zap, label: 'MERN Stack', desc: 'Full-stack web development' },
  { icon: Globe, label: 'Problem Solver', desc: '1000+ problems solved' },
  { icon: Trophy, label: 'Hackathons', desc: 'Multiple competitions' },
  { icon: User, label: 'Intern', desc: 'Industry experience' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Who I Am</span>
        <h2 className="text-4xl font-black text-white mt-2">About <span className="gradient-text">Me</span></h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="glass rounded-2xl p-8 gradient-border glow-purple">
            <p className="text-slate-300 leading-relaxed text-lg mb-6">
              I am a <span className="text-indigo-400 font-semibold">Computer Science Engineering</span> student at{' '}
              <span className="text-purple-400 font-semibold">Sri Eshwar College of Engineering</span> with a passion for
              software development and innovation.
            </p>
            <p className="text-slate-300 leading-relaxed">
              I specialize in <span className="text-cyan-400 font-semibold">MERN stack technologies</span> and enjoy building
              applications that solve real-world challenges. Through internships, hackathons, and projects, I continuously
              improve my technical and problem-solving skills.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map(({ icon: Icon, label, desc }) => (
            <div key={label}
              className="glass rounded-xl p-5 border border-white/5 hover:border-indigo-500/40 hover:glow transition-all duration-300 group cursor-default">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-3 group-hover:from-indigo-500/40 group-hover:to-purple-500/40 transition-all">
                <Icon size={20} className="text-indigo-400" />
              </div>
              <div className="font-semibold text-white">{label}</div>
              <div className="text-slate-500 text-sm">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
