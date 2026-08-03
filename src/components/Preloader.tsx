import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 12) + 6;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setHidden(true);
            if (onComplete) onComplete();
          }, 350);
          return 100;
        }
        return next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[300] bg-[#02050e] flex flex-col items-center justify-center transition-all duration-700 ease-out ${
        progress >= 100 ? 'opacity-0 filter blur-xl pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative mb-6">
        <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-purple-600 opacity-30 blur-lg animate-pulse" />
        <div className="relative text-3xl md:text-4xl font-extrabold tracking-tight font-heading text-white">
          TA <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">Technologies</span>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="w-48 h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800/80 mb-3">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-indigo-400 transition-all duration-150 ease-out shadow-[0_0_12px_#38bdf8]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="font-mono text-sm text-[#7dd3fc] tracking-widest">
        <span>{progress}</span>% <span className="text-slate-500 text-xs font-sans ml-2">INITIALIZING AI CORE</span>
      </div>
    </div>
  );
};
