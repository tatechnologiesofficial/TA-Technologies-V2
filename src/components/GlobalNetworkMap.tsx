import React, { useState } from 'react';
import { Globe, Server, Activity, ShieldCheck, Zap, Sparkles, Radio, ChevronRight, BarChart3, ArrowUpRight } from 'lucide-react';

interface NetworkNode {
  id: string;
  city: string;
  region: string;
  coords: { x: number; y: number }; // percentage on SVG map
  latency: number;
  gpuCluster: string;
  status: 'operational' | 'optimal';
  enclave: string;
}

export const GlobalNetworkMap: React.FC = () => {
  const nodes: NetworkNode[] = [
    { id: 'sf', city: 'San Francisco', region: 'North America West', coords: { x: 18, y: 35 }, latency: 14, gpuCluster: 'NVIDIA H100 SXM5 (x128)', status: 'optimal', enclave: 'AWS Nitro Confidential' },
    { id: 'ny', city: 'New York', region: 'North America East', coords: { x: 29, y: 34 }, latency: 18, gpuCluster: 'NVIDIA H100 SXM5 (x256)', status: 'optimal', enclave: 'GCP Confidential Computing' },
    { id: 'fra', city: 'Frankfurt', region: 'Europe Central', coords: { x: 50, y: 28 }, latency: 24, gpuCluster: 'NVIDIA B200 SXM (x64)', status: 'optimal', enclave: 'ISO 27001 Secure Vault' },
    { id: 'lon', city: 'London', region: 'Europe West', coords: { x: 46, y: 26 }, latency: 21, gpuCluster: 'NVIDIA H100 SXM5 (x128)', status: 'optimal', enclave: 'Zero-Trace Enclave' },
    { id: 'tok', city: 'Tokyo', region: 'Asia Pacific East', coords: { x: 84, y: 38 }, latency: 32, gpuCluster: 'NVIDIA H100 SXM5 (x192)', status: 'optimal', enclave: 'Private Secure Edge' },
    { id: 'sg', city: 'Singapore', region: 'Asia Pacific South', coords: { x: 76, y: 58 }, latency: 28, gpuCluster: 'NVIDIA B200 SXM (x128)', status: 'optimal', enclave: 'Confidential Edge Matrix' },
    { id: 'dhk', city: 'Dhaka', region: 'South Asia Hub', coords: { x: 72, y: 46 }, latency: 26, gpuCluster: 'TA Edge Accelerator (x96)', status: 'optimal', enclave: 'Zero-Retention Node' },
    { id: 'syd', city: 'Sydney', region: 'Oceania East', coords: { x: 89, y: 78 }, latency: 39, gpuCluster: 'NVIDIA H100 SXM5 (x64)', status: 'optimal', enclave: 'Confidential Node' },
  ];

  const [selectedNode, setSelectedNode] = useState<NetworkNode>(nodes[0]);
  const [workloadTokens, setWorkloadTokens] = useState<number>(50); // Millions tokens/month

  // Calculations for ROI Estimator
  const estimatedTimeSavedHours = Math.round(workloadTokens * 14.5);
  const estimatedCostReduction = Math.round(workloadTokens * 420);

  return (
    <section id="global-network" className="relative py-24 px-4 bg-slate-950 border-b border-slate-800/80 overflow-hidden">
      {/* Radial Gradient Ambient Background */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-sky-400/30 font-mono text-xs text-sky-400 uppercase tracking-widest mb-4">
            <Radio className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
            <span>28 Distributed Data Centers</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
            Global Neural <span className="bg-gradient-to-r from-sky-400 via-blue-300 to-indigo-400 bg-clip-text text-transparent">Infrastructure</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Sub-40ms global P99 latency powered by zero-retention confidential hardware enclaves.
          </p>
        </div>

        {/* Interactive World Map & Inspector Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Map View Area */}
          <div className="lg:col-span-8 glass-card p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl relative min-h-[380px] flex flex-col justify-between overflow-hidden bg-slate-950/90">
            <div className="flex items-center justify-between z-10 mb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Globe className="w-4 h-4 text-sky-400" />
                <span>Live Neural Edge Network Topography</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>28/28 Nodes Online</span>
              </div>
            </div>

            {/* Simulated Vector World Map Graphic */}
            <div className="relative w-full h-64 md:h-80 my-4 flex items-center justify-center">
              {/* World Map SVG Paths */}
              <svg className="w-full h-full opacity-30 text-slate-700" viewBox="0 0 1000 500" fill="none">
                {/* Continents outlines */}
                <path d="M150,120 Q200,80 320,110 T400,200 Q300,320 200,300 Z" fill="currentColor" />
                <path d="M420,100 Q550,60 620,120 T580,240 Q480,260 440,160 Z" fill="currentColor" />
                <path d="M640,140 Q800,100 880,180 T780,300 Q680,260 660,200 Z" fill="currentColor" />
                <path d="M720,320 Q840,300 890,400 T780,440 Z" fill="currentColor" />
              </svg>

              {/* Connected Latency Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {nodes.map((n, i) => {
                  if (i === 0) return null;
                  const prev = nodes[i - 1];
                  return (
                    <line
                      key={n.id}
                      x1={`${prev.coords.x}%`}
                      y1={`${prev.coords.y}%`}
                      x2={`${n.coords.x}%`}
                      y2={`${n.coords.y}%`}
                      stroke="rgba(56, 189, 248, 0.25)"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                  );
                })}
              </svg>

              {/* Node Hotspots */}
              {nodes.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    style={{ left: `${node.coords.x}%`, top: `${node.coords.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all ${
                      isSelected ? 'z-30 scale-125' : 'z-20 hover:scale-110'
                    }`}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        isSelected ? 'bg-sky-400' : 'bg-blue-500'
                      }`} />
                      <span className={`relative inline-flex rounded-full h-3 w-3 ${
                        isSelected ? 'bg-sky-300 ring-4 ring-sky-400/40' : 'bg-blue-400'
                      }`} />
                    </span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-white bg-slate-900 border border-slate-700 px-2 py-0.5 rounded shadow-lg whitespace-nowrap pointer-events-none">
                      {node.city} ({node.latency}ms)
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Node Selector Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 mr-1">Select Node:</span>
              {nodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`px-3 py-1 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    selectedNode.id === node.id
                      ? 'bg-blue-600 text-white border border-sky-400/50 shadow-[0_0_12px_rgba(47,107,255,0.4)] font-bold'
                      : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {node.city}
                </button>
              ))}
            </div>
          </div>

          {/* Node Specification Card */}
          <div className="lg:col-span-4 glass-card p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl flex flex-col justify-between bg-slate-950/90">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Server className="w-4 h-4" />
                  <span>Node Telemetry</span>
                </span>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  Active Operational
                </span>
              </div>

              <h3 className="text-2xl font-extrabold font-heading text-white mb-1">
                {selectedNode.city}
              </h3>
              <p className="text-xs font-mono text-slate-400 mb-6">{selectedNode.region}</p>

              <div className="space-y-3 font-mono text-xs mb-8">
                <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-400">P99 Latency Ping:</span>
                  <span className="text-emerald-400 font-bold text-sm">{selectedNode.latency}ms</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-1">
                  <span className="text-slate-400 text-[11px]">Hardware Accelerator:</span>
                  <span className="text-sky-300 font-bold">{selectedNode.gpuCluster}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-1">
                  <span className="text-slate-400 text-[11px]">Enclave Vault:</span>
                  <span className="text-purple-300 font-bold">{selectedNode.enclave}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-600/10 border border-sky-400/30 text-xs text-sky-200 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
              <span>Zero-retention inference with end-to-end encrypted RAM state.</span>
            </div>
          </div>
        </div>

        {/* Enterprise Performance & ROI Estimator Interactive Calculator */}
        <div className="glass-card p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-sky-400/30 font-mono text-xs text-sky-400 uppercase tracking-widest mb-3">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Enterprise ROI Calculator</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-white mb-3">
                Calculate Your Scale Impact
              </h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Adjust expected monthly neural token volume to estimate performance gain and efficiency velocity.
              </p>

              <div className="space-y-4">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Monthly Inference Tokens:</span>
                  <span className="text-sky-400 font-bold">{workloadTokens} Million Tokens</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="500"
                  step="5"
                  value={workloadTokens}
                  onChange={(e) => setWorkloadTokens(parseInt(e.target.value))}
                  className="w-full accent-sky-400 bg-slate-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>5M Tokens</span>
                  <span>250M Tokens</span>
                  <span>500M Tokens</span>
                </div>
              </div>
            </div>

            {/* Right Calculated Output Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
                <div className="text-xs font-mono text-slate-400 uppercase mb-2">Estimated Time Saved</div>
                <div className="text-3xl md:text-4xl font-black font-heading text-sky-400 my-1">
                  {estimatedTimeSavedHours.toLocaleString()} <span className="text-sm font-normal text-slate-300">hrs/mo</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-2">Accelerated task execution speed via MoE caching.</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
                <div className="text-xs font-mono text-slate-400 uppercase mb-2">Compute Efficiency</div>
                <div className="text-3xl md:text-4xl font-black font-heading text-emerald-400 my-1">
                  ${estimatedCostReduction.toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-400 mt-2">Cost reduction compared to traditional dense models.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
