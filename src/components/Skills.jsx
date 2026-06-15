const skillGroups = [
  {
    label: 'Programming Languages',
    color: 'from-indigo-500 to-purple-500',
    skills: ['C', 'C++', 'Java', 'JavaScript'],
  },
  {
    label: 'Frontend',
    color: 'from-purple-500 to-pink-500',
    skills: ['HTML', 'CSS', 'ReactJS', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    color: 'from-cyan-500 to-blue-500',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    label: 'Databases',
    color: 'from-green-500 to-cyan-500',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    label: 'Cloud & Tools',
    color: 'from-orange-500 to-yellow-500',
    skills: ['AWS EC2', 'Git', 'GitHub', 'Postman', 'Vercel'],
  },
  {
    label: 'Core Concepts',
    color: 'from-rose-500 to-indigo-500',
    skills: ['Data Structures & Algorithms', 'OOPs', 'DBMS'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">What I Know</span>
        <h2 className="text-4xl font-black text-white mt-2">Technical <span className="gradient-text">Skills</span></h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map(({ label, color, skills }) => (
          <div key={label} className="glass rounded-2xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:glow group">
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${color} text-white mb-4`}>
              {label}
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-indigo-500/10 hover:border-indigo-500/40 hover:text-indigo-300 transition-all duration-200 cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
