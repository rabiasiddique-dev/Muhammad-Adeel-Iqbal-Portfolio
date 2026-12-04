import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProtectedAvatarProps {
  className?: string;
  alt?: string;
  watermarked?: boolean;
}

/**
 * Renders the profile portrait using a non-<img> CSS background layer
 * beneath a subtle ownership watermark and transparent interaction shield
 * to block right-click saving, mobile long-press menus, drag-and-drop, and misuse.
 */
export const ProtectedAvatar: React.FC<ProtectedAvatarProps> = ({
  className = 'w-full h-full',
  alt = PERSONAL_INFO.name,
  watermarked = true,
}) => {
  const preventSave = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      role="img"
      aria-label={alt}
      onContextMenu={preventSave}
      onDragStart={preventSave}
      className={`relative overflow-hidden select-none protected-photo ${className}`}
    >
      {/* Background-rendered image layer (no <img> tag in DOM) */}
      <div
        aria-hidden="true"
        className="w-full h-full bg-cover bg-no-repeat pointer-events-none protected-photo"
        style={{
          backgroundImage: `url(${PERSONAL_INFO.avatar})`,
          backgroundPosition: '50% 18%',
        }}
      />

      {/* Subtle Diagonal Ownership Watermark (Deters screenshot misuse) */}
      {watermarked && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] pointer-events-none select-none flex flex-col items-center justify-center gap-2 -rotate-12 opacity-40"
        >
          <span className="text-[7px] sm:text-[8px] font-mono tracking-widest uppercase text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] whitespace-nowrap">
            &copy; Rabia Siddique
          </span>
          <span className="text-[6px] sm:text-[7px] font-mono tracking-wider uppercase text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] whitespace-nowrap">
            Portfolio Exclusive
          </span>
        </div>
      )}

      {/* Transparent protective overlay blocking long-press / context save */}
      <div
        aria-hidden="true"
        onContextMenu={preventSave}
        onDragStart={preventSave}
        className="absolute inset-0 z-10 bg-transparent select-none protected-photo"
      />
    </div>
  );
};

interface MonogramAvatarProps {
  className?: string;
  textClassName?: string;
}

export const MonogramAvatar: React.FC<MonogramAvatarProps> = ({
  className = 'w-full h-full',
  textClassName = 'text-sm',
}) => {
  return (
    <div
      aria-label={PERSONAL_INFO.name}
      className={`flex items-center justify-center bg-gradient-to-br from-th-accent via-th-accent-hover to-th-secondary text-th-accent-fg font-editorial select-none shadow-inner ${className}`}
    >
      <span className={`tracking-tight leading-none ${textClassName}`}>
        {PERSONAL_INFO.monogram}
      </span>
    </div>
  );
};
