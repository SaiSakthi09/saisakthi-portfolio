import { Briefcase } from 'lucide-react';

export default function Internship() {
  return (
    <section id="internship" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Work Experience</span>
        <h2 className="text-4xl font-black text-white mt-2">My <span className="gradient-text">Internship</span></h2>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="glass rounded-2xl p-8 border border-indigo-500/20 glow relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-indigo-600/20 to-transparent rounded-bl-full" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Briefcase size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">MERN Stack Development Intern</h3>
                  <p className="text-indigo-400 font-semibold">InterAptitude HemGuru</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium">
                Completed
              </span>
            </div>

            <p className="text-slate-300 leading-relaxed mb-6">
              Worked on a <span className="text-indigo-300 font-semibold">Surplus Food Redistribution Platform</span> — an
              end-to-end MERN stack application designed to connect food donors with NGOs to reduce food waste,
              leveraging AI-powered features via Flowise integration.
            </p>

            <div className="flex flex-wrap gap-2">
              {['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Flowise', 'REST APIs'].map(tech => (
                <span key={tech}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
