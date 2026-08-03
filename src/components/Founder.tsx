import React from 'react';
import { Linkedin, Github, Mail, Quote, Sparkles, ShieldCheck, Cpu, Globe2, Award } from 'lucide-react';
import founderImg from '../assets/images/wmremove-transformed (1).png';
import { TiltCard3D } from './TiltCard3D';

export const Founder: React.FC = () => {
  return (
    <section id="founder" className="relative py-24 px-4 overflow-hidden bg-slate-950/60 border-y border-slate-800/60">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Eyebrow Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-sky-400/30 font-mono text-xs text-sky-400 uppercase tracking-widest mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Executive Leadership &amp; Vision</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
            Meet the Founder
          </h2>
        </div>

        {/* Founder Executive Card */}
        <TiltCard3D className="glass-card p-8 md:p-12 rounded-3xl border border-slate-800/90 relative shadow-2xl bg-slate-950/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Portrait & Quick Badges */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 md:w-52 md:h-52 mx-auto mb-6 group">
                {/* Conic Ring Outer Glow */}
                <div className="absolute -inset-2.5 rounded-full bg-gradient-to-tr from-blue-600 via-sky-400 to-indigo-500 opacity-80 blur-lg group-hover:opacity-100 transition-opacity animate-pulse-glow" />

                {/* Avatar Frame */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-sky-400/60 shadow-2xl bg-slate-900 flex items-center justify-center">
                  <img
                    src={founderImg}
                    alt="Mustazab Ahmad Toor, Founder & CEO of TA Technologies"
                    className="w-full h-full object-cover rounded-full transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Verified Badge Overlay */}
                <div className="absolute bottom-1 right-2 p-2 rounded-full bg-slate-950 border border-sky-400/80 text-sky-400 shadow-xl" title="Verified Founder & CEO">
                  <Award className="w-4 h-4" />
                </div>
              </div>

              {/* Name & Official Title */}
              <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-white mb-1">
                Mustazab Ahmad Toor
              </h3>

              <div className="font-mono text-xs text-sky-400 tracking-widest uppercase mb-4 flex items-center gap-1.5 bg-blue-600/10 border border-sky-400/20 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                <span>FOUNDER &amp; CEO · TA TECHNOLOGIES</span>
              </div>

              {/* Verified Contact Badges */}
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <Globe2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Bangladesh HQ · Global Operations</span>
              </div>
            </div>

            {/* Right Column: Executive Statement & Philosophy */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h4 className="text-xl md:text-2xl font-bold font-heading text-white mb-4 leading-snug">
                  "Building software that is useful first, elegant second, and built to last."
                </h4>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
                  Mustazab Ahmad Toor leads product design, system architecture, and overall company direction at TA Technologies. Driven by an unrelenting standard of craft, he focuses on turning complex artificial intelligence capabilities into practical, reliable tools for people and businesses.
                </p>

                {/* Leadership Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                    <Cpu className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold font-heading text-white">AI Systems Architecture</div>
                      <div className="text-[11px] text-slate-400">Low-latency, high-utility models</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold font-heading text-white">Uncompromising Quality</div>
                      <div className="text-[11px] text-slate-400">Ethical &amp; zero-retention standards</div>
                    </div>
                  </div>
                </div>

                {/* CEO Quote Box */}
                <div className="relative bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/40 border border-slate-800 p-5 rounded-2xl mb-8">
                  <Quote className="absolute -top-3 -left-2 w-7 h-7 text-sky-500/30" />
                  <p className="text-sm md:text-base font-semibold font-heading text-sky-200 italic leading-relaxed">
                    "Every day is a year. If you spend 1 day that means you spend 1 year, so spend it carefully."
                  </p>
                </div>
              </div>

              {/* Social Action Links */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                <a
                  href="https://www.linkedin.com/in/mustazab-r-toor-211a6a356/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-400 hover:bg-slate-800 transition-all text-xs font-semibold cursor-pointer"
                  aria-label="Mustazab Ahmad Toor LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href="https://github.com/tatechnologiesofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-purple-400 hover:bg-slate-800 transition-all text-xs font-semibold cursor-pointer"
                  aria-label="TA Technologies GitHub Organization"
                >
                  <Github className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                  <span>GitHub Organization</span>
                </a>

                <a
                  href="mailto:mustazabrtoorofficial@gmail.com"
                  className="group flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-indigo-400 hover:bg-slate-800 transition-all text-xs font-semibold cursor-pointer"
                  aria-label="Email Founder directly"
                >
                  <Mail className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                  <span>Email Founder</span>
                </a>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </div>
    </section>
  );
};

