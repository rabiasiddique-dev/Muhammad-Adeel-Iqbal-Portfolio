import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Plus, Minus } from 'lucide-react';
import { FAQ_DATA } from '../data/portfolioData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
          <HelpCircle className="w-3.5 h-3.5 text-th-secondary" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          Clarity before we{' '}
          <span className="font-editorial text-[1.06em] text-gradient-clear">
            kick off together.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Everything you need to know about timelines, Meta Ads budgets, creative production, and code ownership.
        </p>
      </div>

      {/* Accordion Items */}
      <div className="space-y-3.5">
        {FAQ_DATA.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-th-surface border-th-accent/50 shadow-clean-md'
                  : 'bg-th-surface/70 border-th-border hover:border-th-accent/35'
              }`}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-th-inset border border-th-border text-[11px] font-medium text-th-secondary shrink-0">
                    {item.category}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-th-text">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-th-accent text-th-accent-fg'
                      : 'bg-th-inset text-th-muted border border-th-border'
                  }`}
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-th-muted leading-relaxed border-t border-th-border/60">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
