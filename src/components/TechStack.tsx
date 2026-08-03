import React, { useState } from 'react';
import { Cpu, Zap, Code2, ShieldCheck, Terminal, Sparkles, Layers, Activity } from 'lucide-react';
import { TechStackItem } from '../types';

import { TiltCard3D } from './TiltCard3D';

export const TechStack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('core');
  const [copied, setCopied] = useState<boolean>(false);

  const stackCategories = [
    { id: 'core', label: 'Neural Architecture', icon: Cpu },
    { id: 'inference', label: 'Inference Engine', icon: Zap },
    { id: 'api', label: 'Developer SDKs', icon: Code2 },
    { id: 'security', label: 'Enterprise Security', icon: ShieldCheck },
  ];

  const stackDetails: Record<string, TechStackItem> = {
    core: {
      id: 'core',
      category: 'Neural Architecture',
      title: 'Proprietary Mixture-of-Experts (MoE) & Multi-Modal Foundation Systems',
      subtitle: 'Trained for high-reasoning accuracy, minimal latency, and domain-adaptive fine-tuning.',
      description: 'Our proprietary model architecture leverages sparse routing to activate only specialized parameter clusters per token. This delivers 10x compute efficiency while maintaining SOTA benchmarks in complex logical deduction, code generation, and structured intent mapping.',
      specs: [
        { label: 'Context Window', value: '128,000 Tokens' },
        { label: 'Sparse Active Params', value: '14B / 70B Total' },
        { label: 'Multimodal Inputs', value: 'Text, Vision, Audio, Code' },
        { label: 'Quantization', value: 'FP8 / INT4 Edge Optimized' },
      ],
      codeSnippet: `// TA Technologies Neural Model Initialization
import { TANeuralCore } from '@ta-tech/neural-engine';

const engine = new TANeuralCore({
  architecture: 'moe-sparse-v4',
  precision: 'fp8',
  contextLength: 128000,
  enableAdaptiveRouting: true,
});

const response = await engine.synthesize({
  prompt: "Analyze enterprise logistics matrix and generate optimal routing topology",
  temperature: 0.15,
});`,
    },
    inference: {
      id: 'inference',
      category: 'Inference Engine',
      title: 'Ultra-Low Latency Tensor Engine & Distributed H100 Clusters',
      subtitle: 'Sub-40ms P99 time-to-first-token with FlashAttention-3 & dynamic batching.',
      description: 'Built on top of custom CUDA kernels and distributed vLLM clusters. Our global edge routing automatically directs requests to the lowest-latency GPU node, delivering near-instantaneous streaming responses for critical business applications.',
      specs: [
        { label: 'P99 TTFT Latency', value: '< 38ms Global' },
        { label: 'Throughput', value: '420 Tokens / sec' },
        { label: 'Global Edge Nodes', value: '28 Data Centers' },
        { label: 'Hardware Backbone', value: 'NVIDIA H100 / B200 SXM' },
      ],
      codeSnippet: `// Real-time Streaming API Response Benchmark
const stream = await taClient.chat.stream({
  model: 'ta-core-1-turbo',
  messages: [{ role: 'user', content: 'Execute workflow optimization' }],
});

for await (const chunk of stream) {
  process.stdout.write(chunk.delta.content);
  // Avg latency per token: 2.1ms
}`,
    },
    api: {
      id: 'api',
      category: 'Developer SDKs',
      title: 'Unified Developer Platform: gRPC, REST, & Native SDKs',
      subtitle: 'Type-safe SDKs for TypeScript, Python, Rust, and Go with automatic retries & telemetry.',
      description: 'Empowering engineers to embed intelligent autonomous features in minutes. Includes built-in schema validation, streaming connection fallback, local vector caching, and end-to-end trace logs for production observability.',
      specs: [
        { label: 'SDK Languages', value: 'TypeScript, Python, Rust, Go' },
        { label: 'Protocol Support', value: 'gRPC, REST, WebSockets' },
        { label: 'Type Safety', value: '100% Strict Type Definitions' },
        { label: 'Rate Limit Capacity', value: '100,000 req/min' },
      ],
      codeSnippet: `// TypeScript Developer SDK Example
import { TaClient } from '@ta-tech/sdk';

const ta = new TaClient({ apiKey: process.env.TA_API_KEY });

const result = await ta.agents.runWorkflow({
  agentId: 'agent_inventory_sync_09',
  inputs: { threshold: 95 },
  onProgress: (status) => console.log('Status:', status),
});`,
    },
    security: {
      id: 'security',
      category: 'Enterprise Security',
      title: 'Zero-Trust Architecture & Private Enterprise Enclaves',
      subtitle: 'SOC2 Type II compliant pipelines with guaranteed zero customer data retention.',
      description: 'Your data belongs strictly to you. All inference requests are encrypted in transit with TLS 1.3 and at rest with AES-256. We offer dedicated private cloud enclaves with zero training on customer data inputs.',
      specs: [
        { label: 'Compliance', value: 'SOC2 Type II, ISO 27001' },
        { label: 'Data Retention', value: 'Zero Customer Log Retention' },
        { label: 'Encryption', value: 'TLS 1.3 + AES-256-GCM' },
        { label: 'Enclave Options', value: 'AWS Nitro & GCP Confidential' },
      ],
      codeSnippet: `// Enterprise Security & Enclave Header Configuration
const secureSession = ta.createPrivateSession({
  enclaveMode: 'confidential-computing',
  zeroLogPolicy: true,
  customEncryptionKey: process.env.CUSTOMER_KMS_KEY,
});`,
    },
  };

  const currentItem = stackDetails[activeTab] || stackDetails['core'];

  const copyCode = () => {
    if (currentItem.codeSnippet) {
      navigator.clipboard.writeText(currentItem.codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="tech-stack" className="relative py-24 px-4 bg-slate-950/80 border-y border-slate-800/80 overflow-hidden">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-sky-400/30 font-mono text-xs text-sky-400 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Silicon Valley Engineering Backbone</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
            Engineered for <span className="bg-gradient-to-r from-sky-400 via-blue-300 to-indigo-400 bg-clip-text text-transparent">Extreme Scale</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            The technology stack driving TA Technologies — from custom sparse neural networks to microsecond GPU scheduling.
          </p>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12">
          {stackCategories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs md:text-sm font-semibold font-heading transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_0_25px_rgba(47,107,255,0.4)] border border-sky-300/50 scale-[1.02]'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-sky-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Tech Overview & Specs */}
          <TiltCard3D className="lg:col-span-6 flex flex-col justify-between glass-card p-8 md:p-10 rounded-3xl border border-slate-800 shadow-2xl h-full">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400 tracking-wider uppercase mb-3">
                <Layers className="w-4 h-4" />
                <span>{currentItem.category}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-white mb-3 leading-snug">
                {currentItem.title}
              </h3>

              <p className="text-sky-300/90 text-sm font-semibold mb-4 font-heading">
                {currentItem.subtitle}
              </p>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8">
                {currentItem.description}
              </p>
            </div>

            {/* Spec Matrix Grid */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-800/80">
              {currentItem.specs.map((spec, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/80">
                  <div className="text-[11px] font-mono text-slate-400 uppercase">{spec.label}</div>
                  <div className="text-sm font-bold font-heading text-white mt-1 text-sky-200">{spec.value}</div>
                </div>
              ))}
            </div>
          </TiltCard3D>

          {/* Right Column: Interactive Code Console */}
          <TiltCard3D className="lg:col-span-6 flex flex-col glass-card rounded-3xl border border-slate-800/90 shadow-2xl overflow-hidden bg-slate-950/90 h-full">
            {/* Terminal Top Bar */}
            <div className="px-5 py-3.5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="font-mono text-xs text-slate-400 ml-2 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-sky-400" />
                  <span>system-telemetry.log</span>
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Stream</span>
              </div>
            </div>

            {/* Architecture Telemetry Monitor (Replaces raw pre element) */}
            <div className="p-6 flex-1 font-mono text-xs leading-relaxed text-slate-300 bg-slate-950 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="text-sky-400 font-semibold border-b border-slate-800/80 pb-2 flex items-center justify-between">
                  <span>[ACTIVE PIPELINE] {currentItem.category.toUpperCase()}</span>
                  <span className="text-[10px] text-slate-400">Node ID: TA-CLUSTER-US-EAST</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Active Compute Load:</span>
                    <span className="text-sky-300 font-bold">14.2% (Sparse Allocation)</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-sky-400 to-blue-600 h-full w-[14.2%]" />
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Average P99 Streaming Latency:</span>
                    <span className="text-emerald-400 font-bold">34.8ms</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full w-[95%]" />
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 bg-slate-900/50 p-3 rounded-xl border border-slate-800/60 font-mono flex items-center justify-between">
                <span>Routing Protocol: gRPC / TLS 1.3</span>
                <span className="text-sky-400 font-medium">SOC2 Type II Enclave</span>
              </div>
            </div>

            {/* Terminal Footer Status Bar */}
            <div className="px-5 py-3 bg-slate-900/50 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Cluster Health: 100% Operational</span>
              </div>
              <span className="text-sky-400 font-semibold">TA Technologies v2.4</span>
            </div>
          </TiltCard3D>
        </div>
      </div>
    </section>
  );
};
