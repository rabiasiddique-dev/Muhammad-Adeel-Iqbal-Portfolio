import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { WhatsAppAppIcon } from './SocialIcons';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="w-11 h-11 rounded-full bg-th-surface/95 border border-th-border hover:border-th-accent/60 text-th-muted hover:text-th-text shadow-clean-md backdrop-blur-md flex items-center justify-center transition-colors"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={PERSONAL_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-th-surface/95 border border-emerald-500/40 hover:border-emerald-400 shadow-[0_10px_30px_-6px_rgba(16,185,129,0.3)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
        title="Chat directly on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-40" />
          <WhatsAppAppIcon className="w-4 h-4 relative" />
        </span>
        <span className="hidden sm:inline text-xs font-medium text-th-text group-hover:text-th-positive transition-colors">
          WhatsApp Direct
        </span>
      </a>
    </div>
  );
};
