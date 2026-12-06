import React, { useEffect, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ParticleBackground: React.FC = () => {
  const [cursor, setCursor] = useState({ x: 50, y: 20 });

  useEffect(() => {
    let rafId: number | null = null;
    const handlePointerMove = (e: PointerEvent) => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        setCursor({ x, y });
        rafId = null;
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-th-bg transition-colors duration-300 print:hidden">
      {/* Corporate Architecture Background Image */}
      <img
        src={PERSONAL_INFO.heroBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.18] dark:opacity-[0.18] transition-opacity duration-500 select-none"
      />

      {/* Theme-Colored Atmospheric Gradient Veil */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgb(var(--th-bg) / 0.50) 0%, rgb(var(--th-bg) / 0.80) 55%, rgb(var(--th-bg) / 0.94) 100%)',
        }}
      />

      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-obsidian-grid opacity-70" />

      {/* Interactive Cursor Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${cursor.x}% ${cursor.y}%, rgb(var(--th-accent) / 0.085), transparent 65%)`,
        }}
      />

      {/* Top Primary Radial Ambient Floating Orb */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[1150px] h-[560px] rounded-full opacity-90 animate-float-slow"
        style={{
          background:
            'radial-gradient(ellipse at center, rgb(var(--th-accent) / 0.18) 0%, rgb(var(--th-secondary) / 0.10) 42%, rgb(var(--th-bg) / 0) 75%)',
        }}
      />

      {/* Bottom Right Secondary Ambient Floating Orb */}
      <div
        className="absolute -bottom-56 -right-32 w-[780px] h-[560px] rounded-full opacity-80 animate-float-slow-reverse"
        style={{
          background:
            'radial-gradient(ellipse at center, rgb(var(--th-secondary) / 0.14) 0%, rgb(var(--th-accent) / 0.06) 45%, rgb(var(--th-bg) / 0) 75%)',
        }}
      />
    </div>
  );
};
