import React, { useState } from 'react';
import { Bot, Send, Sparkles, Terminal, ShieldCheck, Cpu, Code2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

export const AiAssistantWidget: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'Hello! I am TA Neural Assistant v2.4. How can I help you explore TA Technologies solutions or edge deployment architectures today?',
      time: 'JUST NOW',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const presetQueries = [
    'What is TA Edge Core?',
    'Tell me about Founder & CEO Mustazab Ahmad Toor',
    'How low is the P99 latency?',
    'What cybersecurity tools do you provide?',
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const qLower = query.toLowerCase();

      if (qLower.includes('edge') || qLower.includes('core') || qLower.includes('product')) {
        reply =
          'TA Edge Core is our ultra-low latency micro-node runtime. It operates across 28 global datacenters delivering sub-12ms inference, zero-egress data transfer, and hardware-level quantum encryption.';
      } else if (qLower.includes('mustazab') || qLower.includes('toor') || qLower.includes('founder') || qLower.includes('ceo')) {
        reply =
          'Mustazab Ahmad Toor is the Founder & CEO of TA Technologies. Under his leadership and vision, TA Technologies has grown into an innovator in practical AI systems, edge compute, and zero-trust cyber defense.';
      } else if (qLower.includes('latency') || qLower.includes('p99') || qLower.includes('speed')) {
        reply =
          'Our P99 edge network achieves average global latencies under 12ms. Laser satellite interconnects allow direct node-to-node optical bypass without standard fiber hops.';
      } else if (qLower.includes('cyber') || qLower.includes('security') || qLower.includes('shield')) {
        reply =
          'TA Cyber Edge features post-quantum cryptographic vaults, automated real-time threat neutralization, and hardware-isolated execution environments (TEE).';
      } else {
        reply = `Thanks for asking about "${query}". TA Technologies provides high-performance neural hardware, global edge routing, and automated AI deployment pipelines. Feel free to contact our engineering team for custom integration details!`;
      }

      const botMsg: Message = {
        sender: 'assistant',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <section id="ai-assistant" className="py-24 relative z-10 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-xs font-mono text-sky-400 mb-4">
            <Bot className="w-3.5 h-3.5" />
            <span>INTERACTIVE AI ASSISTANT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Ask <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">TA Neural Assistant</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm md:text-base">
            Test our AI prompt assistant in real-time to learn about our neural hardware, global datacenters, or developer APIs.
          </p>
        </div>

        {/* AI Terminal Window */}
        <div className="max-w-4xl mx-auto">
          <TiltCard3D className="glass-card rounded-3xl border border-slate-800/90 shadow-2xl overflow-hidden bg-slate-950/90">
            
            {/* Terminal Top Bar */}
            <div className="px-6 py-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-300 ml-2 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-sky-400" />
                  ta-neural-assistant.v2.4
                </span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                LIVE
              </div>
            </div>

            {/* Chat Body */}
            <div className="p-6 h-[340px] overflow-y-auto space-y-4 font-sans text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-sky-500 text-slate-950 font-medium rounded-br-none shadow-lg shadow-sky-500/10'
                        : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-none shadow-md'
                    }`}
                  >
                    <div className="text-xs font-mono mb-1 text-slate-400 opacity-80 flex items-center gap-1">
                      {msg.sender === 'assistant' && <Bot className="w-3 h-3 text-sky-400" />}
                      <span>{msg.sender === 'user' ? 'YOU' : 'TA NEURAL AI'} • {msg.time}</span>
                    </div>
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400 bg-slate-900/60 p-3 rounded-2xl w-max border border-slate-800">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>TA Neural AI is generating response...</span>
                </div>
              )}
            </div>

            {/* Quick Presets */}
            <div className="px-6 py-3 bg-slate-900/40 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs font-mono scrollbar-none">
              <span className="text-slate-500 shrink-0">PRESETS:</span>
              {presetQueries.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(preset)}
                  className="px-3 py-1 rounded-xl bg-slate-800/80 hover:bg-sky-500/20 hover:text-sky-300 text-slate-300 border border-slate-700/60 transition-all shrink-0"
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-slate-900/90 border-t border-slate-800 flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask anything about TA Technologies products or founder..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 font-mono"
              />
              <button
                onClick={() => handleSend()}
                className="p-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl transition-all shadow-md shadow-sky-500/20 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </TiltCard3D>
        </div>

      </div>
    </section>
  );
};
