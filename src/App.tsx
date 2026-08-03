import React from 'react';
import { Preloader } from './components/Preloader';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressAndGlow } from './components/ScrollProgressAndGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Products } from './components/Products';
import { TechStack } from './components/TechStack';
import { ThreeChip3DViewer } from './components/ThreeChip3DViewer';
import { Storytelling3DScroll } from './components/Storytelling3DScroll';
import { GlobalNetworkMap } from './components/GlobalNetworkMap';
import { RoiCalculator } from './components/RoiCalculator';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { AmbientAudioPlayer } from './components/AmbientAudioPlayer';
import { MissionVision } from './components/MissionVision';
import { Founder } from './components/Founder';
import { Values } from './components/Values';
import { Roadmap } from './components/Roadmap';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-[#f4f7fb] overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* Skip to Content Link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-sky-400 focus:text-slate-950 focus:font-bold focus:rounded-xl focus:shadow-2xl"
      >
        Skip to content
      </a>

      {/* Preloader */}
      <Preloader />

      {/* Custom Cursor & Mouse Spotlight */}
      <CustomCursor />

      {/* Top Scroll Progress Bar & Cursor Glow */}
      <ScrollProgressAndGlow />

      {/* Ambient Canvas & Particle System */}
      <BackgroundCanvas />

      {/* Navigation Bar */}
      <Navbar onContactClick={() => scrollToSection('contact')} />

      {/* Main Content Sections */}
      <main id="main" className="relative z-10">
        {/* Hero Section */}
        <Hero
          onExploreProducts={() => scrollToSection('products')}
          onExploreMission={() => scrollToSection('vision')}
        />

        {/* Wave SVG Divider */}
        <div className="relative h-1 -mt-1 pointer-events-none z-10" aria-hidden="true">
          <svg className="w-full h-12 block filter drop-shadow-[0_0_10px_rgba(47,107,255,0.4)]" viewBox="0 0 1200 60" preserveAspectRatio="none">
            <path d="M0,30 C300,60 900,0 1200,30" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* At a Glance / Stats */}
        <Stats />

        {/* About Us */}
        <About />

        {/* Products & Platforms */}
        <Products />

        {/* Silicon Valley Tech Stack & Architecture */}
        <TechStack />

        {/* Interactive 3D Silicon Processor Architecture Viewer */}
        <ThreeChip3DViewer />

        {/* 🎬 3D Scroll Storytelling Experience */}
        <Storytelling3DScroll />

        {/* Global Distributed Neural Network Map & Edge Latency */}
        <GlobalNetworkMap />

        {/* Interactive Enterprise ROI & Latency Savings Calculator */}
        <RoiCalculator />

        {/* Interactive TA AI Assistant Terminal */}
        <AiAssistantWidget />

        {/* Mission & Vision */}
        <MissionVision />

        {/* Founder & CEO */}
        <Founder />

        {/* Core Values */}
        <Values />

        {/* Roadmap */}
        <Roadmap />

        {/* Contact Us */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Persistent Peaceful Cyber Ambient Audio Player */}
      <AmbientAudioPlayer />
    </div>
  );
}
