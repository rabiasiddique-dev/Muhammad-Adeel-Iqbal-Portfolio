import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProtectedAvatarProps {
  className?: string;
  alt?: string;
  watermarked?: boolean;
}

/**
 * Renders the visible profile portrait using a non-<img> CSS background layer
 * beneath a transparent interaction shield to block right-click "Save image",
 * copy/paste, mobile long-press save menus, and drag-and-drop saving.
 */
export const ProtectedAvatar: React.FC<ProtectedAvatarProps> = ({
  className = 'w-full h-full',
  alt = PERSONAL_INFO.name,
  watermarked = false,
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
      onCopy={preventSave}
      onCut={preventSave}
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

      {/* Optional subtle watermark */}
      {watermarked && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] pointer-events-none select-none flex flex-col items-center justify-center gap-2 -rotate-12 opacity-35"
        >
          <span className="text-[7px] sm:text-[8px] font-mono tracking-widest uppercase text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] whitespace-nowrap">
            &copy; Rabia Siddique
          </span>
        </div>
      )}

      {/* Transparent protective overlay blocking long-press, copy & context save */}
      <div
        aria-hidden="true"
        onContextMenu={preventSave}
        onDragStart={preventSave}
        onCopy={preventSave}
        onCut={preventSave}
        className="absolute inset-0 z-10 bg-transparent select-none protected-photo"
      />
    </div>
  );
};
