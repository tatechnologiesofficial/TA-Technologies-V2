import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check touch screen or low power
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', onMouseMove);

    // Hover effect for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Smooth lerp for outer ring
  useEffect(() => {
    if (isTouch) return;
    let animId: number;

    const lerpRing = () => {
      setRingPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.18,
        y: prev.y + (pos.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(lerpRing);
    };

    animId = requestAnimationFrame(lerpRing);
    return () => cancelAnimationFrame(animId);
  }, [pos, isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Outer Cursor Ring */}
      <div
        className={`fixed pointer-events-none z-[200] rounded-full border transition-all duration-150 mix-blend-difference transform -translate-x-1/2 -translate-y-1/2 ${
          hovering
            ? 'w-14 h-14 border-sky-400 bg-sky-400/10'
            : 'w-8 h-8 border-slate-300/40'
        }`}
        style={{
          left: `${ringPos.x}px`,
          top: `${ringPos.y}px`,
        }}
      />

      {/* Inner Glowing Cursor Dot */}
      <div
        className="fixed pointer-events-none z-[200] w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8] transform -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
        }}
      />

      {/* Mouse Radial Spotlight Background */}
      <div
        className="fixed pointer-events-none z-[1] w-[600px] h-[600px] rounded-full transform -translate-x-1/2 -translate-y-1/2 opacity-30 mix-blend-screen transition-opacity duration-300"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          background: 'radial-gradient(circle, rgba(47, 107, 255, 0.15) 0%, transparent 70%)',
        }}
      />
    </>
  );
};
