import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle2, Copy, Sparkles, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('mustazabrtoorofficial@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24 px-4 bg-slate-950/80 border-t border-slate-800/80">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="font-mono text-xs text-sky-400 uppercase tracking-widest mb-3">
          Let's connect
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-4">
          Get in touch
        </h2>

        <div className="flex items-center justify-center gap-2 text-slate-400 text-sm md:text-base mb-10">
          <MapPin className="w-4 h-4 text-sky-400" />
          <span>Bangladesh · Building toward a global vision</span>
        </div>

        {/* Email Quick Banner */}
        <div className="glass-card p-4 rounded-2xl max-w-lg mx-auto flex items-center justify-between gap-3 mb-12 border border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden text-left">
            <div className="p-2.5 rounded-xl bg-blue-600/20 text-sky-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="truncate">
              <div className="text-[10px] font-mono text-slate-400">DIRECT EMAIL</div>
              <a
                href="mailto:mustazabrtoorofficial@gmail.com"
                className="text-sm font-semibold text-white hover:text-sky-300 transition-colors truncate block"
              >
                mustazabrtoorofficial@gmail.com
              </a>
            </div>
          </div>

          <button
            onClick={copyEmail}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
            title="Copy Email Address"
          >
            {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Form Container */}
        <div className="glass-card p-8 md:p-10 rounded-3xl border border-slate-800 text-left shadow-2xl relative">
          {submitted ? (
            <div className="text-center py-10 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-white mb-2">Message Transmitted!</h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                Thank you for reaching out to TA Technologies. Our team will review your message and respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-2">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-2">YOUR EMAIL</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-2">MESSAGE</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can TA Technologies assist your goals?"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-400 via-sky-300 to-blue-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all cursor-pointer active:scale-95"
              >
                <Send className="w-4 h-4 fill-slate-950" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <a
            href="https://www.linkedin.com/in/mustazab-r-toor-211a6a356/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-400 transition-colors text-xs font-semibold"
          >
            <Linkedin className="w-4 h-4 text-sky-400" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/tatechnologiesofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-purple-400 transition-colors text-xs font-semibold"
          >
            <Github className="w-4 h-4 text-purple-400" />
            <span>GitHub</span>
          </a>

          <a
            href="mailto:mustazabrtoorofficial@gmail.com"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-400 transition-colors text-xs font-semibold"
          >
            <Mail className="w-4 h-4 text-indigo-400" />
            <span>Contact Us</span>
          </a>
        </div>
      </div>
    </section>
  );
};
