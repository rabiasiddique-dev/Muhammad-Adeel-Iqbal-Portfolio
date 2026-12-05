import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProtectedAvatarProps {
  className?: string;
  alt?: string;
}

/**
 * Renders Muhammad Adeel Iqbal's profile portrait cleanly.
 */
export const ProtectedAvatar: React.FC<ProtectedAvatarProps> = ({
  className = 'w-full h-full',
  alt = PERSONAL_INFO.name,
}) => {
  return (
    <div
      className={`relative overflow-hidden select-none bg-th-inset ${className}`}
    >
      <img
        src={PERSONAL_INFO.avatar}
        alt={alt}
        className="w-full h-full object-cover object-[50%_18%]"
        draggable={false}
      />
    </div>
  );
};
