import React from 'react';
import { Lightbulb, Shield, Award, Sparkles, HeartHandshake, Globe } from 'lucide-react';

export const Values: React.FC = () => {
  const values = [
    { title: 'Innovation', desc: 'Pushing boundaries with cutting-edge AI research', icon: Lightbulb },
    { title: 'Integrity', desc: 'Ethical engineering and transparent practices', icon: Shield },
    { title: 'Excellence', desc: 'Obsessive attention to detail in every build', icon: Award },
    { title: 'Creativity', desc: 'Inventive solutions to complex human challenges', icon: Sparkles },
    { title: 'Trust', desc: 'Reliable, secure software for everyday users', icon: HeartHandshake },
    { title: 'Global Impact', desc: 'Built in Bangladesh, serving users worldwide', icon: Globe },
  ];

  return (
    <section className="relative py-20 px-4 bg-slate-950/40 border-y border-slate-800/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="font-mono text-xs text-sky-400 uppercase tracking-widest mb-2">
            Our Foundation
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-white tracking-tight">
            Core values
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="gcard-glow group cursor-default"
              >
                <div className="glass-card p-5 rounded-2xl text-center h-full flex flex-col items-center justify-center transition-all duration-300 group-hover:-translate-y-1">
                  <div className="p-3 rounded-2xl bg-blue-600/10 border border-sky-400/20 text-sky-400 mb-3 group-hover:scale-110 group-hover:bg-blue-600/20 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-bold font-heading text-white group-hover:text-sky-300 transition-colors mb-1">
                    {v.title}
                  </div>
                  <div className="text-[11px] text-slate-400 leading-tight">
                    {v.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
