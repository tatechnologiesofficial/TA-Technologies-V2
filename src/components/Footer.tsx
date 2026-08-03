import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 border-t border-slate-800/60 bg-slate-950 text-center z-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Logo */}
        <div className="text-xl font-extrabold font-heading text-white mb-2">
          TA <span className="text-[#5b8dff]">Technologies</span>
        </div>

        {/* Tagline */}
        <p className="text-sm text-slate-400 max-w-md mb-6">
          Building the future with artificial intelligence.
        </p>

        {/* Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 mb-8 font-medium">
          <a href="#about" className="hover:text-sky-300 transition-colors">About</a>
          <a href="#products" className="hover:text-sky-300 transition-colors">Products</a>
          <a href="#vision" className="hover:text-sky-300 transition-colors">Mission</a>
          <a href="#founder" className="hover:text-sky-300 transition-colors">Founder</a>
          <a href="#contact" className="hover:text-sky-300 transition-colors">Contact</a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-600 font-mono">
          © {currentYear} TA Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
