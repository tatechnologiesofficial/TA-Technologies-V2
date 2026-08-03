import React, { useState } from 'react';
import { ArrowRight, Sparkles, Terminal, Activity, Layers, Play, CheckCircle2, Zap, Send, RefreshCw, Cpu } from 'lucide-react';
import { AiOrb } from './AiOrb';

interface HeroProps {
  onExploreProducts: () => void;
  onExploreMission: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts, onExploreMission }) => {
  const [activePromptIndex, setActivePromptIndex] = useState(0);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [streamOutput, setStreamOutput] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);

  const presetPrompts = [
    {
      title: 'Workflow Automation',
      prompt: 'Synthesize invoice approval matrix and trigger ERP webhook',
      output: '⚡ Intent Matched: Enterprise ERP Workflow\n-> Validated 14 approval rules (100% compliant)\n-> Webhook dispatched to Endpoint: /api/v2/erp-dispatch\n-> Execution Time: 34ms | Tokens: 128 | Status: Success',
    },
    {
      title: 'Neural Reasoning',
      prompt: 'Optimize multi-cloud GPU cluster routing for sub-40ms latency',
      output: '🧠 Neural Cluster Optimizer Active\n-> Selected Nodes: US-East-H100 + SG-Confidential-Node\n-> Load Balanced: 99.98% efficiency\n-> Projected Latency: 36.2ms P99 | Memory Saved: 4.2GB',
    },
    {
      title: 'Developer Synthesis',
      prompt: 'Generate TypeScript SDK schema for real-time vector stream',
      output: '💻 TA-DevKit Code Generator\n-> Generated 4 strict interfaces: VectorStream, NeuralChunk, Payload, EventTrace\n-> Zero dependency bundle size: 3.4KB\n-> Type safety: 100% strict ESM verified',
    },
  ];

  const handleRunPreset = (index: number) => {
    setActivePromptIndex(index);
    setCustomPrompt('');
    executePrompt(presetPrompts[index].prompt, presetPrompts[index].output);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    const output = `✨ Custom AI Synthesis Complete\n-> Processing prompt: "${customPrompt}"\n-> Executed across TA-Core-1 Sparse MoE Engine\n-> Result: Optimal execution plan generated & validated.`;
    executePrompt(customPrompt, output);
  };

  const executePrompt = (promptText: string, fullOutput: string) => {
    setIsExecuting(true);
    setStreamOutput('');
    setLatencyMs(null);

    const start = performance.now();
    let currentLen = 0;
    const interval = setInterval(() => {
      currentLen += 5;
      setStreamOutput(fullOutput.slice(0, currentLen));
      if (currentLen >= fullOutput.length) {
        clearInterval(interval);
        setIsExecuting(false);
        setLatencyMs(Math.round(performance.now() - start + 28));
      }
    }, 20);
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 px-4 overflow-hidden">
      {/* 3D AI Orb Layer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-auto opacity-70 md:opacity-85 z-0">
        <div className="w-[90vw] h-[90vw] max-w-[650px] max-h-[650px]">
          <AiOrb />
        </div>
      </div>

      {/* Floating Code Chips */}
      <div className="hidden lg:block absolute top-[18%] left-[5%] z-10 font-mono text-xs text-sky-300/90 bg-slate-900/80 backdrop-blur-md border border-slate-800/80 px-4 py-2.5 rounded-xl shadow-2xl animate-float">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-blue-400" />
          <span>model.intent.predict() → 99.9%</span>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-[24%] left-[6%] z-10 font-mono text-xs text-purple-300/90 bg-slate-900/80 backdrop-blur-md border border-slate-800/80 px-4 py-2.5 rounded-xl shadow-2xl animate-float style-[animation-delay:-2s]">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-sky-400" />
          <span>vLLM P99 Latency: 34.8ms</span>
        </div>
      </div>

      <div className="hidden lg:block absolute top-[22%] right-[5%] z-10 font-mono text-xs text-sky-300/90 bg-slate-900/80 backdrop-blur-md border border-slate-800/80 px-4 py-2.5 rounded-xl shadow-2xl animate-float style-[animation-delay:-4s]">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span>TA-Core-1 MoE Architecture</span>
        </div>
      </div>

      {/* Content Center Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Silicon Valley Grade Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-sky-400/40 text-sky-300 font-mono text-xs font-semibold tracking-wider uppercase mb-6 shadow-[0_0_25px_rgba(56,189,248,0.2)]">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span>Next-Generation General AI &amp; Neural Systems</span>
        </div>

        {/* Main Brand Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight font-heading text-white mb-6 drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)] leading-none">
          TA <span className="bg-gradient-to-r from-sky-400 via-blue-300 to-indigo-400 bg-clip-text text-transparent">Technologies</span>
        </h1>

        {/* Executive Subtitle */}
        <h2 className="text-xl md:text-3xl font-extrabold text-slate-100 font-heading tracking-wide mb-4 max-w-3xl">
          Building practical, high-performance artificial intelligence for people and teams.
        </h2>

        {/* Value Proposition */}
        <p className="max-w-2xl text-slate-300 text-base md:text-lg leading-relaxed mb-8">
          We pioneer custom AI assistants, automated enterprise workflow engines, and developer APIs engineered for speed, utility, and real-world precision.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center items-center mb-12">
          <button
            onClick={onExploreProducts}
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold btn-white-glow active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 fill-slate-950 text-slate-950" />
            <span>Explore AI Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreMission}
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-cyan-400/50 transition-all duration-300 active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <Cpu className="w-4 h-4 text-sky-400" />
            <span>Our Vision &amp; Mission</span>
          </button>
        </div>

        {/* Interactive Hero AI Terminal Playground */}
        <div className="w-full max-w-3xl glass-card rounded-3xl border border-slate-800 shadow-2xl p-4 md:p-6 text-left bg-slate-950/80 mb-12">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-400" />
              <span className="font-mono text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Live Interactive Neural Sandbox
              </span>
            </div>
            {latencyMs !== null && (
              <div className="font-mono text-[11px] text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                <span>Execution: {latencyMs}ms</span>
              </div>
            )}
          </div>

          {/* Preset Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono text-slate-400 mr-1">Sample Intent:</span>
            {presetPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleRunPreset(i)}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                  activePromptIndex === i && !customPrompt
                    ? 'bg-blue-600 text-white border border-sky-400/50 shadow-[0_0_12px_rgba(47,107,255,0.4)]'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          {/* Interactive Form */}
          <form onSubmit={handleCustomSubmit} className="flex gap-2 mb-4">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder={presetPrompts[activePromptIndex].prompt}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none focus:border-sky-400 transition-colors font-mono"
            />
            <button
              type="submit"
              disabled={isExecuting}
              className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs md:text-sm flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
            >
              {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>Run Intent</span>
            </button>
          </form>

          {/* Terminal Output */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 font-mono text-xs text-sky-300 min-h-[90px] whitespace-pre-wrap leading-relaxed shadow-inner">
            {streamOutput !== null ? (
              streamOutput
            ) : (
              presetPrompts[activePromptIndex].output
            )}
            {isExecuting && <span className="inline-block w-2 h-4 ml-1 bg-sky-400 animate-pulse" />}
          </div>
        </div>

        {/* Silicon Valley Credibility Ticker */}
        <div className="pt-6 border-t border-slate-800/60 w-full flex flex-wrap items-center justify-around gap-6 text-slate-400 font-mono text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-sky-400" />
            <span>Sub-40ms Global Latency</span>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Sparse MoE Architecture</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Zero Customer Data Retention</span>
          </div>
        </div>
      </div>
    </section>
  );
};

