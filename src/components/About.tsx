import React from 'react';
import { Cpu, Globe, Zap, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="font-mono text-xs text-sky-400 uppercase tracking-widest mb-4">
          Who we are
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mb-8">
          A technology company focused on <span className="text-sky-300">practical AI</span>
        </h2>

        {/* Narrative Card */}
        <div className="glass-card p-8 md:p-12 rounded-3xl border border-slate-800/80 relative text-left shadow-2xl">
          <div className="absolute top-0 right-12 -translate-y-1/2 px-4 py-1 rounded-full bg-blue-600/20 border border-blue-500/40 text-sky-300 font-mono text-xs">
            Practical Intelligence
          </div>

          <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-6">
            TA Technologies builds intelligent software powered by artificial intelligence. We work on assistants, automation, and developer tools aimed at solving real, everyday problems for people and teams.
          </p>

          <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8">
            We're an early-stage company based in Bangladesh, building toward products that are useful first and impressive second.
          </p>

          {/* Key Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/50">
              <Cpu className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white font-heading">Focused AI</div>
                <div className="text-xs text-slate-400">Targeted utility</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/50">
              <Globe className="w-5 h-5 text-blue-400 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white font-heading">Global Vision</div>
                <div className="text-xs text-slate-400">Based in Bangladesh</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/50">
              <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-white font-heading">Built to Last</div>
                <div className="text-xs text-slate-400">Thoughtful design</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
