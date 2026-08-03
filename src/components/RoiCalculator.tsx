import React, { useState } from 'react';
import { Calculator, Zap, TrendingUp, ShieldCheck, DollarSign, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';

export const RoiCalculator: React.FC = () => {
  const [nodes, setNodes] = useState<number>(25);
  const [queriesMillions, setQueriesMillions] = useState<number>(250); // 250M queries
  const [regions, setRegions] = useState<number>(4);

  // Math Calculations
  const traditionalCostPerMillion = 1.8; // $1.80 per million traditional cloud queries
  const taCostPerMillion = 0.45; // $0.45 per million on TA Edge

  const traditionalTotalCost = queriesMillions * traditionalCostPerMillion + nodes * 350;
  const taTotalCost = queriesMillions * taCostPerMillion + nodes * 90;
  const monthlySavings = Math.max(0, Math.round(traditionalTotalCost - taTotalCost));
  const yearlySavings = monthlySavings * 12;

  // Latency calculation based on regions spread
  const traditionalLatency = Math.max(35, Math.round(180 - regions * 6));
  const taLatency = Math.max(4, Math.round(18 - regions * 0.7));
  const latencyImprovementPercent = Math.round(((traditionalLatency - taLatency) / traditionalLatency) * 100);

  return (
    <section id="roi-calculator" className="py-24 relative z-10 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-mono text-emerald-400 mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>INTERACTIVE ENTERPRISE ROI CALCULATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Calculate Your <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-blue-400 bg-clip-text text-transparent">Infrastructure Savings</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm md:text-base">
            See how much your organization saves in monthly cloud expenditure and global latency overhead by migrating to TA Technologies' edge neural infrastructure.
          </p>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Interactive Sliders */}
          <div className="lg:col-span-7 glass-card p-8 md:p-10 rounded-3xl border border-slate-800/90 shadow-2xl bg-slate-950/80 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold font-heading text-white mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-sky-400" />
                <span>Adjust Workload Parameters</span>
              </h3>

              {/* Slider 1: Active Server Nodes */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-mono text-slate-300">ACTIVE COMPUTE NODES:</label>
                  <span className="text-sm font-mono font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-xl">
                    {nodes} Nodes
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="200"
                  value={nodes}
                  onChange={(e) => setNodes(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>1 Node</span>
                  <span>100 Nodes</span>
                  <span>200 Nodes</span>
                </div>
              </div>

              {/* Slider 2: Monthly API Queries */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-mono text-slate-300">MONTHLY QUERY VOLUME:</label>
                  <span className="text-sm font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl">
                    {queriesMillions >= 1000 ? `${(queriesMillions / 1000).toFixed(1)} Billion` : `${queriesMillions} Million`}
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="2000"
                  step="10"
                  value={queriesMillions}
                  onChange={(e) => setQueriesMillions(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>10 Million</span>
                  <span>1 Billion</span>
                  <span>2 Billion</span>
                </div>
              </div>

              {/* Slider 3: Target Global Regions */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-mono text-slate-300">TARGET GLOBAL EDGE REGIONS:</label>
                  <span className="text-sm font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-xl">
                    {regions} Regions
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  value={regions}
                  onChange={(e) => setRegions(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>1 Region (Local)</span>
                  <span>8 Regions</span>
                  <span>15 Regions (Global)</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-400 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
              <span>Includes zero-egress fee architecture & automated autoscaling out-of-the-box.</span>
            </div>
          </div>

          {/* Right Column: Calculated Results Card */}
          <TiltCard3D className="lg:col-span-5 glass-card p-8 md:p-10 rounded-3xl border border-slate-800/90 shadow-2xl bg-slate-950/90 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-mono font-bold text-white uppercase">ESTIMATED RESULTS</span>
                </div>
                <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-full">
                  REAL-TIME MODEL
                </span>
              </div>

              {/* Big Yearly Savings Badge */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900/80 to-slate-950 border border-emerald-500/30 text-center mb-6">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">Estimated Annual Savings</div>
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 tracking-tight">
                  ${yearlySavings.toLocaleString()} / yr
                </div>
                <div className="text-xs font-mono text-slate-400 mt-2">
                  (${monthlySavings.toLocaleString()} saved every month)
                </div>
              </div>

              {/* Latency Comparison Card */}
              <div className="space-y-4 font-mono text-xs">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-slate-400 text-[10px]">TRADITIONAL CLOUD P99 LATENCY</div>
                    <div className="text-sm text-red-400 font-bold mt-0.5">{traditionalLatency} ms</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600" />
                  <div>
                    <div className="text-slate-400 text-[10px]">TA NEURAL EDGE LATENCY</div>
                    <div className="text-sm text-emerald-400 font-bold mt-0.5">{taLatency} ms</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">LATENCY REDUCTION:</span>
                  <span className="text-sky-300 font-bold">{latencyImprovementPercent}% FASTER</span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400">BANDWIDTH EFFICIENCY:</span>
                  <span className="text-purple-300 font-bold">4.2x HIGHER THROUGHPUT</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80">
              <a
                href="#contact"
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-600 text-slate-950 font-bold font-mono text-xs text-center block hover:shadow-lg hover:shadow-sky-500/25 transition-all"
              >
                REQUEST CUSTOM ENTERPRISE QUOTE
              </a>
            </div>
          </TiltCard3D>

        </div>

      </div>
    </section>
  );
};
