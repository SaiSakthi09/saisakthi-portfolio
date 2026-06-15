import { ExternalLink } from 'lucide-react';

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const projects = [
  {
    title: 'Food Share',
    subtitle: 'Food Waste Management System',
    desc: 'A MERN stack platform connecting food donors with NGOs to reduce food waste using AI-based features and intelligent matching algorithms.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AI', 'Flowise'],
    color: 'from-green-500 to-cyan-500',
    emoji: '🍽️',
    github: 'https://github.com/SaiSakthi09',
  },
  {
    title: 'FemAura',
    subtitle: 'Women Health Management System',
    desc: 'An intelligent menstrual health tracking system with cycle prediction, multilingual support, and interactive data visualization dashboards.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'ML', 'i18n', 'Chart.js'],
    color: 'from-pink-500 to-purple-500',
    emoji: '💜',
    github: 'https://github.com/SaiSakthi09',
  },
  {
    title: 'Dora Buzzi Café',
    subtitle: 'Smart Pre-Order & Menu Management',
    desc: 'A MERN-based web application enabling travelers to pre-order food with a comprehensive admin dashboard for real-time order management.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Admin Dashboard'],
    color: 'from-orange-500 to-yellow-500',
    emoji: '☕',
    github: 'https://github.com/SaiSakthi09',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">What I've Built</span>
        <h2 className="text-4xl font-black text-white mt-2">Featured <span className="gradient-text">Projects</span></h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(({ title, subtitle, desc, tags, color, emoji, github }) => (
          <div key={title}
            className="glass rounded-2xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-2 hover:glow group flex flex-col">
            {/* Header */}
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
              {emoji}
            </div>

            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className={`text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent mb-3`}>
              {subtitle}
            </p>
            <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{desc}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {tags.map(t => (
                <span key={t}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-400 text-xs">
                  {t}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-auto">
              <a href={github} target="_blank" rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl glass border border-white/10 text-slate-300 hover:text-white hover:border-indigo-500/40 transition-all text-sm font-medium">
                <GithubIcon /> GitHub
              </a>
              <a href={github} target="_blank" rel="noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r ${color} text-white text-sm font-medium hover:opacity-90 transition-opacity`}>
                <ExternalLink size={16} /> View
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
