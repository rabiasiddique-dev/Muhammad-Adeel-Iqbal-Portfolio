import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  MapPin,
  FileText
} from 'lucide-react';
import { EXPERIENCE_DATA, PERSONAL_INFO } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenProfile: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onOpenProfile,
}) => {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
            <Briefcase className="w-3.5 h-3.5 text-th-secondary" />
            <span>Work Experience</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em] leading-[1.12]">
            Accounting, bookkeeping &amp;{' '}
            <span className="font-editorial text-[1.06em] text-gradient-clear">
              corporate finance.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-th-muted font-normal leading-relaxed">
            Currently serving as <span className="text-th-text font-medium">{PERSONAL_INFO.currentRole}</span> at <span className="text-th-text font-medium">{PERSONAL_INFO.currentCompany}</span>, following roles across pharmaceuticals, distribution bookkeeping, and OGDCL.
          </p>
        </div>

        {/* View / Print CV Button */}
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

      {/* All 5 Work Experience Entries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5 ${
              exp.current
                ? 'lg:col-span-2 clean-card border-th-accent/60 bg-gradient-to-br from-th-accent/10 via-th-surface to-th-surface'
                : 'clean-card'
            }`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-th-inset border border-th-border text-th-text">
                  {exp.period}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-th-positive">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Current Role
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-3 py-1 rounded-full bg-th-inset border border-th-border text-th-muted">
                    <MapPin className="w-3 h-3 text-th-secondary" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl text-th-text tracking-tight">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-th-accent-soft mt-1">
                  {exp.company}
                </div>
              </div>

              <ul
                className={`pt-3 border-t border-th-border ${
                  exp.current ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-2.5'
                }`}
              >
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-th-muted leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-th-positive shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
