import React, { useEffect, useState } from 'react';
import { Menu, X, Sparkles, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'products', 'tech-stack', 'architecture-3d', 'story-3d', 'global-network', 'roi-calculator', 'ai-assistant', 'vision', 'founder', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Products', href: '#products', id: 'products' },
    { name: 'Tech Stack', href: '#tech-stack', id: 'tech-stack' },
    { name: '3D Core', href: '#architecture-3d', id: 'architecture-3d' },
    { name: '3D Story', href: '#story-3d', id: 'story-3d' },
    { name: 'Global Edge', href: '#global-network', id: 'global-network' },
    { name: 'ROI Calc', href: '#roi-calculator', id: 'roi-calculator' },
    { name: 'AI Assist', href: '#ai-assistant', id: 'ai-assistant' },
    { name: 'Mission', href: '#vision', id: 'vision' },
    { name: 'Founder', href: '#founder', id: 'founder' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,1000px)] rounded-full transition-all duration-500 glass-panel px-5 py-3 ${
        scrolled ? 'shadow-[0_10px_30px_rgba(0,0,0,0.6)] border-slate-800/80 bg-slate-950/70' : 'bg-slate-950/40 border-slate-800/50'
      }`}
      aria-label="Primary"
    >
      <div className="flex items-center justify-between">
        {/* Premium Animated Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="group flex items-center gap-2.5 text-lg font-extrabold tracking-tight font-heading text-white select-none"
        >
          {/* Animated Neon Logo Badge */}
          <div className="relative w-9 h-9 rounded-xl p-[1px] bg-gradient-to-tr from-sky-400 via-blue-600 to-indigo-500 shadow-[0_0_15px_rgba(47,107,255,0.4)] group-hover:shadow-[0_0_28px_rgba(56,189,248,0.7)] transition-all duration-500 group-hover:scale-105">
            {/* Pulsing Backlight */}
            <div className="absolute inset-0 rounded-xl bg-sky-400/30 filter blur-sm group-hover:blur-md transition-all opacity-70 group-hover:opacity-100" />

            <div className="relative w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center font-black text-xs tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-blue-400 group-hover:rotate-6 transition-transform duration-300">
              <span className="drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">TA</span>
            </div>
            {/* Live Indicator Dot */}
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-sky-400 border-2 border-slate-950 animate-ping" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-sky-400 border-2 border-slate-950" />
          </div>

          {/* Animated Gradient Brand Text */}
          <div className="flex flex-col">
            <span className="text-base md:text-lg font-extrabold font-heading tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-blue-300 group-hover:from-sky-300 group-hover:via-blue-200 group-hover:to-indigo-300 transition-all duration-300 drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]">
              TA <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent font-black group-hover:brightness-125 transition-all">Technologies</span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 group-hover:text-sky-400 transition-colors uppercase mt-0.5">
              Neural Systems
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-full border border-slate-800/60">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-600/90 text-white shadow-[0_0_12px_rgba(47,107,255,0.5)] font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onContactClick}
            className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-950 bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] transition-all duration-300 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            <span>Get in touch</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-slate-800/80 flex flex-col gap-2 pb-2 animate-in fade-in slide-in-from-top-2 duration-300">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-blue-600/30 text-sky-300 border border-sky-500/30'
                  : 'text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onContactClick();
            }}
            className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 transition-colors"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Get in touch</span>
          </button>
        </div>
      )}
    </nav>
  );
};
