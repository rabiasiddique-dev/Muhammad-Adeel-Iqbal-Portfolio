import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  MapPin,
  FileText,
  ChevronRight
} from 'lucide-react';
import { EXPERIENCE_DATA, PERSONAL_INFO } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenProfile: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onOpenProfile,
}) => {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCE_DATA[0].id);
  const activeExp = EXPERIENCE_DATA.find((e) => e.id === selectedId) || EXPERIENCE_DATA[0];

  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
            <Briefcase className="w-3.5 h-3.5 text-th-secondary" />
            <span>Work Experience</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em] leading-[1.12]">
            Accounting, SAP/ERP &amp;{' '}
            <span className="font-editorial text-[1.06em] text-gradient-clear">
              corporate finance.
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenProfile}
            className="px-5 py-2.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-xs font-medium flex items-center gap-2 transition-colors shadow-violet-glow"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View / Print Full CV</span>
          </button>
        </div>
      </div>

      {/* Interactive Split: Compact Role Selector + Focused Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Role Tabs (6 roles, compact & breathable) */}
        <div className="lg:col-span-5 space-y-2.5">
          {EXPERIENCE_DATA.map((exp) => {
            const isSelected = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'clean-card border-th-accent bg-th-surface shadow-clean-md'
                    : 'bg-th-surface/75 hover:bg-th-surface border-th-border hover:border-th-accent/40'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-th-muted">
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-th-positive">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-sm sm:text-base font-medium text-th-text truncate">
                    {exp.role}
                  </div>
                  <div className="text-xs text-th-accent-soft truncate">
                    {exp.company}
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'text-th-accent translate-x-0.5' : 'text-th-subtle'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Focused Experience Detail Card with Visual Header Banner */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="clean-card rounded-3xl overflow-hidden"
            >
              {/* Visual Cover Banner */}
              <div className="relative h-28 sm:h-32 overflow-hidden border-b border-th-border">
                <img
                  src={PERSONAL_INFO.heroBg}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-th-accent/80 via-th-accent-hover/70 to-th-secondary/75" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25">
                      {activeExp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-black/25 backdrop-blur-md">
                      <MapPin className="w-3 h-3" />
                      {activeExp.location}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-tight">
                      {activeExp.role}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-th-border">
                  <span className="text-sm sm:text-base font-medium text-th-accent-soft">
                    {activeExp.company}
                  </span>
                  {activeExp.current && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-th-positive">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Currently Working Here
                    </span>
                  )}
                </div>

                <ul className="space-y-2.5">
                  {activeExp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-th-muted leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-th-positive shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
