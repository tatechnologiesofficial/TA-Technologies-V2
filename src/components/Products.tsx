import React, { useState } from 'react';
import {
  Bot,
  GraduationCap,
  Workflow,
  Cloud,
  MessageSquare,
  Smartphone,
  Code2,
  Zap,
  ChevronRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { Product } from '../types';
import { ProductDemoModal } from './ProductDemoModal';

import { TiltCard3D } from './TiltCard3D';

export const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const products: Product[] = [
    {
      id: 'p1',
      title: 'TA Nexus Assistant',
      codename: 'TA-Core-1',
      description: 'A conversational general intelligence engine designed for complex reasoning, multi-step problem solving, and task synthesis.',
      iconName: 'bot',
      badge: 'Flagship Core',
      metric: '< 38ms Latency',
      category: 'core',
      demoType: 'assistant',
    },
    {
      id: 'p2',
      title: 'TA Adaptive Learner',
      codename: 'TA-Learn-MoE',
      description: 'Personalized adaptive educational system that models individual cognitive pacing and builds custom interactive mastery graphs.',
      iconName: 'education',
      badge: 'Cognitive Engine',
      metric: '99.4% Comprehension',
      category: 'core',
      demoType: 'education',
    },
    {
      id: 'p3',
      title: 'TA AutoFlow Engine',
      codename: 'TA-Flow-v3',
      description: 'Autonomous enterprise pipeline orchestrator that converts unstructured email, docs, and webhooks into executed database transactions.',
      iconName: 'automation',
      badge: 'Autonomous Agents',
      metric: '10x Team Velocity',
      category: 'automation',
      demoType: 'automation',
    },
    {
      id: 'p4',
      title: 'TA Compute Matrix',
      codename: 'TA-Infra-Node',
      description: 'Confidential distributed cloud infrastructure optimized for vLLM streaming, zero data retention enclaves, and global edge routing.',
      iconName: 'cloud',
      badge: 'Confidential Cloud',
      metric: '99.99% SLA Uptime',
      category: 'infrastructure',
      demoType: 'cloud',
    },
    {
      id: 'p5',
      title: 'TA OmniConnect Chat',
      codename: 'TA-Chat-Embed',
      description: 'Low-latency embeddable agent stack with real-time semantic memory, multi-language translation, and CRM sync.',
      iconName: 'chatbot',
      badge: 'Embeddable SDK',
      metric: 'Sub-50ms Stream',
      category: 'automation',
      demoType: 'chatbot',
    },
    {
      id: 'p6',
      title: 'TA Pocket AI Mobile',
      codename: 'TA-Edge-Mobile',
      description: 'Ultra-lightweight neural models optimized for offline on-device inference on iOS and Android with zero privacy compromises.',
      iconName: 'mobile',
      badge: 'On-Device AI',
      metric: 'Zero Server Dependency',
      category: 'core',
      demoType: 'mobile',
    },
    {
      id: 'p7',
      title: 'TA DevCore SDK',
      codename: 'TA-DevKit-v2',
      description: 'Type-safe developer toolchain for building, testing, and monitoring custom LLM agents with automated evaluation suites.',
      iconName: 'devtools',
      badge: 'Developer APIs',
      metric: 'TypeScript & Python',
      category: 'devtools',
      demoType: 'devtools',
    },
    {
      id: 'p8',
      title: 'TA FlowSuite Productivity',
      codename: 'TA-Flow-Work',
      description: 'Intelligent workspace layer that automates calendar scheduling, synthesis of meeting action items, and cross-tool task synchronization.',
      iconName: 'productivity',
      badge: 'Enterprise Suite',
      metric: '4.5 hrs/wk Saved',
      category: 'automation',
      demoType: 'productivity',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'core', label: 'Core Intelligence' },
    { id: 'automation', label: 'Automations & Agents' },
    { id: 'infrastructure', label: 'Infrastructure & DevTools' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory || (selectedCategory === 'infrastructure' && p.category === 'devtools'));

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'bot':
        return <Bot className="w-6 h-6 text-sky-400" />;
      case 'education':
        return <GraduationCap className="w-6 h-6 text-sky-400" />;
      case 'automation':
        return <Workflow className="w-6 h-6 text-sky-400" />;
      case 'cloud':
        return <Cloud className="w-6 h-6 text-sky-400" />;
      case 'chatbot':
        return <MessageSquare className="w-6 h-6 text-sky-400" />;
      case 'mobile':
        return <Smartphone className="w-6 h-6 text-sky-400" />;
      case 'devtools':
        return <Code2 className="w-6 h-6 text-sky-400" />;
      default:
        return <Zap className="w-6 h-6 text-sky-400" />;
    }
  };

  return (
    <section id="products" className="relative py-24 px-4 bg-slate-950/40">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-sky-400/30 font-mono text-xs text-sky-400 uppercase tracking-widest mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Product Matrix</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
            AI Products &amp; Platforms
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Built for enterprise reliability, extreme speed, and tangible real-world utility.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-mono text-xs font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(47,107,255,0.4)] border border-sky-400/50 scale-105'
                  : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <TiltCard3D
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="gcard-glow group h-full"
            >
              <div className="glass-card p-6 rounded-2xl h-full flex flex-col justify-between transition-all duration-300 group-hover:border-sky-500/40">
                <div>
                  {/* Icon & Codename Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-blue-600/10 border border-sky-400/20 group-hover:border-sky-400/50 group-hover:bg-blue-600/20 transition-all duration-300 shadow-[0_0_15px_rgba(47,107,255,0.15)]">
                      {getIcon(product.iconName)}
                    </div>
                    <span className="font-mono text-[10px] text-sky-300 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg">
                      {product.codename}
                    </span>
                  </div>

                  {/* Title & Badge */}
                  <div className="mb-2">
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-sky-300 transition-colors">
                      {product.title}
                    </h3>
                    {product.badge && (
                      <span className="inline-block font-mono text-[10px] text-sky-400/90 font-medium">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>

                {/* Metric & Action Footer */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-mono text-[11px] text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                    {product.metric}
                  </span>
                  <span className="flex items-center gap-1 text-sky-400 font-semibold group-hover:text-sky-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Demo</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </div>

      {/* Interactive Modal */}
      <ProductDemoModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
};

