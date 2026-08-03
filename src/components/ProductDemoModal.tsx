import React, { useState } from 'react';
import { X, Send, Sparkles, Code, Play, CheckCircle, Terminal, Layers, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProductDemoModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDemoModal: React.FC<ProductDemoModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  // Interactive state for Assistant
  const [promptInput, setPromptInput] = useState('How can TA Technologies assist our team workflow?');
  const [assistantResponse, setAssistantResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Interactive state for Code Generator
  const [copiedCode, setCopiedCode] = useState(false);

  // Interactive state for Automation Flow
  const [workflowStep, setWorkflowStep] = useState(1);

  const handleSimulatePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setLoading(true);
    setAssistantResponse(null);

    setTimeout(() => {
      setAssistantResponse(
        `TA Technologies AI Assistant integrated! Processed prompt "${promptInput}". Recommendation: Leverage custom automation pipelines with natural language intent matching to reduce manual overhead by 74%.`
      );
      setLoading(false);
    }, 900);
  };

  const copySdkSnippet = () => {
    navigator.clipboard.writeText(`npm install @ta-tech/ai-sdk\n\nimport { TaAI } from '@ta-tech/ai-sdk';\nconst ai = new TaAI({ apiKey: process.env.TA_AI_KEY });`);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="glass-card w-full max-w-2xl rounded-3xl border border-slate-700/80 p-6 md:p-8 relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Close Product Demo"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-sky-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="font-mono text-xs text-sky-400 uppercase tracking-wider">Product Demo</div>
            <h3 className="text-2xl font-bold font-heading text-white">{product.title}</h3>
          </div>
        </div>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
          {product.description}
        </p>

        {/* Dynamic Simulator Content */}
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 mb-6">
          {product.demoType === 'assistant' && (
            <div>
              <div className="text-xs font-mono text-slate-400 mb-3 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-sky-400" />
                <span>Interactive AI Assistant Playground</span>
              </div>

              <form onSubmit={handleSimulatePrompt} className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Ask the AI Assistant..."
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>Run</span>
                </button>
              </form>

              {assistantResponse && (
                <div className="p-4 rounded-xl bg-blue-950/40 border border-sky-500/30 text-sky-200 text-sm animate-in fade-in">
                  <div className="font-mono text-xs text-sky-400 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Assistant Output</span>
                  </div>
                  {assistantResponse}
                </div>
              )}
            </div>
          )}

          {product.demoType === 'automation' && (
            <div>
              <div className="text-xs font-mono text-slate-400 mb-4">Interactive Workflow Pipeline</div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono">
                <div className={`p-3 rounded-xl border ${workflowStep >= 1 ? 'bg-blue-600/20 border-sky-400 text-sky-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  1. Trigger Received
                </div>
                <div className={`p-3 rounded-xl border ${workflowStep >= 2 ? 'bg-purple-600/20 border-purple-400 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  2. AI Enriched
                </div>
                <div className={`p-3 rounded-xl border ${workflowStep >= 3 ? 'bg-emerald-600/20 border-emerald-400 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
                  3. Action Completed
                </div>
              </div>
              <button
                onClick={() => setWorkflowStep((prev) => (prev % 3) + 1)}
                className="mt-4 w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center justify-center gap-2"
              >
                <span>Step Workflow Pipeline ({workflowStep}/3)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {product.demoType === 'devtools' && (
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>SDK Quickstart</span>
                <button onClick={copySdkSnippet} className="text-sky-400 hover:underline cursor-pointer">
                  {copiedCode ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <pre className="p-3 bg-slate-950 rounded-xl text-xs font-mono text-sky-300 overflow-x-auto border border-slate-800">
{`npm install @ta-tech/ai-sdk

import { TaAI } from '@ta-tech/ai-sdk';
const ai = new TaAI({ apiKey: process.env.TA_AI_KEY });`}
              </pre>
            </div>
          )}

          {['education', 'cloud', 'chatbot', 'mobile', 'productivity'].includes(product.demoType) && (
            <div className="text-center py-6">
              <div className="inline-flex p-3 rounded-full bg-blue-600/20 text-sky-400 mb-3">
                <Layers className="w-6 h-6 animate-bounce" />
              </div>
              <div className="text-sm font-semibold text-white mb-1">Live Demo Environment Ready</div>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Interactive production sandbox pre-configured for {product.title}. Ready for deployment test.
              </p>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
