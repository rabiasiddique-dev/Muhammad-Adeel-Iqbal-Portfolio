import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProtectedAvatarProps {
  className?: string;
  alt?: string;
}

/**
 * Renders a refined monogram badge for Muhammad Adeel Iqbal.
 */
export const ProtectedAvatar: React.FC<ProtectedAvatarProps> = ({
  className = 'w-full h-full',
  alt = PERSONAL_INFO.name,
}) => {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden select-none flex items-center justify-center bg-gradient-to-br from-th-accent via-th-accent-hover to-th-secondary text-th-accent-fg font-display font-medium tracking-tight ${className}`}
    >
      <span className="text-sm sm:text-base">{PERSONAL_INFO.monogram}</span>
    </div>
  );
};
