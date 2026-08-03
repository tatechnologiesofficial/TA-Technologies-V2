import React, { useEffect, useState } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';

export const ScrollProgressAndGlow: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [showTopBtn, setShowTopBtn] = useState<boolean>(false);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = Math.min(100, Math.max(0, (winScroll / height) * 100));
      setScrollPercent(scrolled);
      setShowTopBtn(winScroll > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse Cursor Aura tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // IntersectionObserver for Reveal Animations on Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-item, section');
    elements.forEach((el) => {
      if (!el.classList.contains('reveal-item')) {
        el.classList.add('reveal-item');
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-900/80 z-[100] overflow-hidden pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-all duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Cyber Mouse Pointer Ambient Glow Effect (Desktop) */}
      <div
        className="hidden md:block fixed pointer-events-none z-30 transition-transform duration-75 ease-out rounded-full filter blur-[80px] opacity-40"
        style={{
          left: `${mousePos.x - 150}px`,
          top: `${mousePos.y - 150}px`,
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 80%)',
        }}
      />

      {/* Floating Back to Top Pill Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-400/60 shadow-2xl backdrop-blur-xl font-mono text-xs font-semibold transition-all duration-300 cursor-pointer active:scale-95 group"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-4 h-4 text-sky-400 group-hover:-translate-y-0.5 transition-transform" />
          <span>TOP</span>
          <span className="text-[10px] text-sky-400 font-bold bg-sky-500/10 border border-sky-400/20 px-2 py-0.5 rounded-full">
            {Math.round(scrollPercent)}%
          </span>
        </button>
      )}
    </>
  );
};
