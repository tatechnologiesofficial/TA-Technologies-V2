import React from 'react';
import { Target, Eye, Compass, Star } from 'lucide-react';

export const MissionVision: React.FC = () => {
  return (
    <section id="vision" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="gcard-glow group">
            <div className="glass-card p-8 md:p-10 rounded-2xl h-full flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="font-mono text-xs text-sky-400 uppercase tracking-widest flex items-center gap-2">
                    <Target className="w-4 h-4 text-sky-400" />
                    <span>Our Mission</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold font-heading text-white leading-snug">
                  Building intelligent software that improves everyday life.
                </h3>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80 text-sm text-slate-400 flex items-center justify-between">
                <span>Purpose-driven engineering</span>
                <Compass className="w-4 h-4 text-slate-500" />
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="gcard-glow group">
            <div className="glass-card p-8 md:p-10 rounded-2xl h-full flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="font-mono text-xs text-purple-400 uppercase tracking-widest flex items-center gap-2">
                    <Eye className="w-4 h-4 text-purple-400" />
                    <span>Our Vision</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold font-heading text-white leading-snug">
                  To become one of the world's most trusted AI software companies.
                </h3>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80 text-sm text-slate-400 flex items-center justify-between">
                <span>Uncompromising quality & trust</span>
                <Star className="w-4 h-4 text-slate-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
