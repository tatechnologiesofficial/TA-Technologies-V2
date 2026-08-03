import React, { useState } from 'react';
import { CheckCircle2, Clock, Calendar, ArrowRight } from 'lucide-react';
import { RoadmapItem } from '../types';

export const Roadmap: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('2026');

  const roadmapItems: RoadmapItem[] = [
    {
      year: '2026',
      title: 'Foundation & R&D',
      status: 'active',
      description: 'Establish core engineering architecture, research proprietary AI assistant models, and lay foundational Bangladesh HQ.',
      details: ['Company Incorporation', 'AI Assistant Core Architecture', 'Early Prototype Validation'],
    },
    {
      year: '2027',
      title: 'First AI Products',
      status: 'upcoming',
      description: 'Deploy initial AI Assistant beta, launching early Developer SDK and Business Automation workflow modules.',
      details: ['AI Assistant Beta Launch', 'Developer SDK v1.0', 'Enterprise Pilot Partnerships'],
    },
    {
      year: '2028',
      title: 'Public Launch',
      status: 'planned',
      description: 'Full public release of TA Technologies AI platform, AI Education modules, and cloud infrastructure expansion.',
      details: ['Global App Store Release', 'AI Education Suite Launch', 'SOC2 Security Certification'],
    },
    {
      year: '2030',
      title: 'Scale the Team',
      status: 'planned',
      description: 'Expand global engineering talent, launch Developer Marketplace, and scale AI infrastructure across regions.',
      details: ['Global Developer Portal', 'Multi-Region Data Nodes', 'Expanded Product Ecosystem'],
    },
    {
      year: '2035',
      title: 'Global AI Platform',
      status: 'planned',
      description: 'Pioneering next-generation autonomous AI systems and ubiquitous productivity tools for millions worldwide.',
      details: ['Autonomous AI Network', 'Global Research Institute', 'Ubiquitous AI Ecosystem'],
    },
  ];

  const currentItem = roadmapItems.find((item) => item.year === selectedYear) || roadmapItems[0];

  return (
    <section id="roadmap" className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs text-sky-400 uppercase tracking-widest mb-3">
            Roadmap
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
            Where we're headed
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-base">
            Our multi-year strategic roadmap driving long-term AI innovation and global scale.
          </p>
        </div>

        {/* Year Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {roadmapItems.map((item) => {
            const isSelected = item.year === selectedYear;
            return (
              <button
                key={item.year}
                onClick={() => setSelectedYear(item.year)}
                className={`relative px-6 py-3 rounded-full font-mono text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(47,107,255,0.5)] border border-sky-400/50 scale-105'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {item.status === 'active' && (
                  <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                )}
                <span>{item.year}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Item View */}
        <div className="glass-card p-8 md:p-12 rounded-3xl border border-slate-800/80 shadow-2xl relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-extrabold font-mono text-sky-400">{currentItem.year}</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-medium ${
                    currentItem.status === 'active'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {currentItem.status === 'active' ? '● CURRENT PHASE' : 'PLANNED PHASE'}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-white">
                {currentItem.title}
              </h3>
            </div>
          </div>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8">
            {currentItem.description}
          </p>

          <div className="pt-6 border-t border-slate-800/80">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">Key Milestones</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentItem.details.map((detail, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-sm font-medium text-slate-200">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
