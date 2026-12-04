import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProtectedAvatarProps {
  className?: string;
  alt?: string;
}

/**
 * Renders the profile portrait using a non-<img> CSS background layer
 * beneath a transparent interaction shield to block right-click "Save image",
 * mobile long-press save menus, and drag-and-drop saving.
 */
export const ProtectedAvatar: React.FC<ProtectedAvatarProps> = ({
  className = 'w-full h-full',
  alt = PERSONAL_INFO.name,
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
