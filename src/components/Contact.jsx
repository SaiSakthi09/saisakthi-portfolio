import { useState } from 'react';
import { Mail, Phone, Send, MapPin } from 'lucide-react';

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'tsaisakthi09@gmail.com', href: 'mailto:tsaisakthi09@gmail.com', color: 'text-indigo-400' },
  { icon: Phone, label: 'Phone', value: '+91 9360979590', href: 'tel:+919360979590', color: 'text-green-400' },
  { icon: GithubIcon, label: 'GitHub', value: 'SaiSakthi09', href: 'https://github.com/SaiSakthi09', color: 'text-slate-300' },
  { icon: LinkedInIcon, label: 'LinkedIn', value: 't-saisakthi', href: 'https://www.linkedin.com/in/t-saisakthi-00645a3a3/', color: 'text-blue-400' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:tsaisakthi09@gmail.com?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
        <h2 className="text-4xl font-black text-white mt-2">Contact <span className="gradient-text">Me</span></h2>
        <p className="text-slate-400 mt-3 max-w-xl mx-auto">
          Have an opportunity or just want to say hi? My inbox is always open!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Info */}
        <div className="flex flex-col gap-4">
          {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="glass rounded-xl p-4 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:glow flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-indigo-500/10 transition-all">
                <Icon size={18} className={color} />
              </div>
              <div>
                <div className="text-slate-500 text-xs">{label}</div>
                <div className="text-slate-200 font-medium">{value}</div>
              </div>
            </a>
          ))}

          <div className="glass rounded-xl p-4 border border-white/5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
              <MapPin size={18} className="text-rose-400" />
            </div>
            <div>
              <div className="text-slate-500 text-xs">Location</div>
              <div className="text-slate-200 font-medium">Tamil Nadu, India</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/5">
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1.5">Name</label>
              <input
                type="text" required placeholder="Your name"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-all"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1.5">Email</label>
              <input
                type="email" required placeholder="your@email.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-all"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1.5">Message</label>
              <textarea
                required rows={4} placeholder="Your message..."
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-all resize-none"
              />
            </div>
            <button type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 hover:scale-[1.02] glow">
              {sent ? '✓ Message Sent!' : <><Send size={18} /> Send Message</>}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
