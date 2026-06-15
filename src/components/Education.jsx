import { GraduationCap, Calendar, Award } from 'lucide-react';

const edu = [
  {
    school: 'Sri Eshwar College of Engineering',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 8.03',
    type: 'University',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    school: 'PM Shri Kendriya Vidyalaya',
    degree: 'Higher Secondary (HSC)',
    period: 'Class XII',
    score: '66.0%',
    type: 'School',
    color: 'from-purple-500 to-cyan-500',
  },
  {
    school: 'PM Shri Kendriya Vidyalaya',
    degree: 'Secondary School (SSLC)',
    period: 'Class X',
    score: '77.7%',
    type: 'School',
    color: 'from-cyan-500 to-indigo-500',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Academic Background</span>
        <h2 className="text-4xl font-black text-white mt-2">My <span className="gradient-text">Education</span></h2>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 hidden md:block" />

        <div className="flex flex-col gap-8">
          {edu.map((e, i) => (
            <div key={i} className="md:pl-20 relative group">
              {/* Dot */}
              <div className={`hidden md:flex absolute left-5 top-6 w-6 h-6 rounded-full bg-gradient-to-br ${e.color} items-center justify-center ring-4 ring-slate-900`}>
                <GraduationCap size={12} className="text-white" />
              </div>

              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:glow group-hover:-translate-y-1">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${e.color} text-white mb-2`}>
                      {e.type}
                    </span>
                    <h3 className="text-xl font-bold text-white">{e.school}</h3>
                    <p className="text-slate-400 mt-1">{e.degree}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-1 justify-end">
                      <Calendar size={14} /> {e.period}
                    </div>
                    <div className="flex items-center gap-1.5 text-indigo-300 font-semibold justify-end">
                      <Award size={14} /> {e.score}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
