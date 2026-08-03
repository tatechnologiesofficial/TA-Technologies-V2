import React from 'react';

export const Stats: React.FC = () => {
  const stats = [
    { value: '2026', label: 'Founded', sub: 'Inception Year' },
    { value: 'AI', label: 'Core focus', sub: 'Assistants & Tools' },
    { value: 'BD', label: 'Headquartered', sub: 'Global Vision' },
    { value: 'Early', label: 'Stage', sub: 'Fast Innovation' },
  ];

  return (
    <section id="stats" className="relative py-16 border-y border-slate-800/60 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="font-mono text-xs text-center text-sky-400 uppercase tracking-widest mb-10">
          At a glance
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-sky-500/30 transition-all duration-300 group"
            >
              <div className="text-3xl md:text-5xl font-extrabold font-heading text-white group-hover:text-sky-300 transition-colors mb-2 text-glow-blue">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-200 font-heading mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 font-mono">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
