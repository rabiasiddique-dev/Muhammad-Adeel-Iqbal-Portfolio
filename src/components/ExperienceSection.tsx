import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  CheckCircle2,
  MapPin,
  Download,
  FileText,
  ArrowRight,
  ExternalLink,
  Code2,
  Sparkles
} from 'lucide-react';
import {
  CV_SYSTEM_PROJECTS,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  TECHNICAL_SKILLS_DATA
} from '../data/portfolioData';

interface ExperienceSectionProps {
  onContactClick: () => void;
  onOpenProfile: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onContactClick,
  onOpenProfile,
}) => {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header + Freelance Availability CTA */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
            <Briefcase className="w-3.5 h-3.5 text-th-secondary" />
            <span>Experience, Current Role &amp; Education</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em] leading-[1.12]">
            Active industry role &amp;{' '}
            <span className="font-editorial text-[1.06em] text-gradient-clear">
              freelance readiness.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-th-muted font-normal leading-relaxed">
            Currently working as a <span className="text-th-text font-medium">{PERSONAL_INFO.currentRole}</span> at <span className="text-th-text font-medium">{PERSONAL_INFO.currentCompany}</span> while accepting select freelance &amp; remote contracts worldwide.
          </p>
        </div>

        {/* CV View & Direct Download Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenProfile}
            className="px-5 py-2.5 rounded-full bg-th-surface hover:bg-th-elevated border border-th-border hover:border-th-accent/50 text-th-text text-xs font-medium flex items-center gap-2 transition-colors shadow-clean-sm"
          >
            <FileText className="w-3.5 h-3.5 text-th-secondary" />
            <span>View Full CV</span>
          </button>

          <a
            href={PERSONAL_INFO.cvPdfUrl}
            download={PERSONAL_INFO.cvFileName}
            className="px-5 py-2.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-xs font-medium flex items-center gap-2 transition-colors shadow-violet-glow"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
      </div>

      {/* Freelance Availability Highlight Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="mb-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-th-surface to-th-accent/10 border border-emerald-500/35 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-clean-sm"
      >
        <div className="flex items-start sm:items-center gap-3.5">
          <span className="relative flex h-3 w-3 shrink-0 mt-1 sm:mt-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
          </span>
          <div>
            <div className="text-sm sm:text-base font-medium text-th-text flex flex-wrap items-center gap-2">
              <span>Available for Freelancing Projects &amp; Remote Contracts</span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-th-positive font-medium">
                Open Now
              </span>
            </div>
            <p className="text-xs text-th-muted mt-0.5">
              Custom React/Next.js web applications, Meta Ads campaign scaling, social media management, and Canva &amp; CapCut creative production.
            </p>
          </div>
        </div>

        <button
          onClick={onContactClick}
          className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors shrink-0 shadow-clean-sm"
        >
          <span>Hire Me for Freelance</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </motion.div>

      {/* Experience Timeline Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5 ${
              exp.current
                ? 'clean-card border-th-accent/60 bg-gradient-to-b from-th-accent/10 via-th-surface to-th-surface'
                : 'clean-card'
            }`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-th-inset border border-th-border text-th-text">
                  {exp.period}
                </span>
                {exp.current ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-th-positive">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Currently Working Here
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-3 py-1 rounded-full bg-th-inset border border-th-border text-th-muted">
                    <MapPin className="w-3 h-3 text-th-secondary" />
                    {exp.location}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-2xl text-th-text tracking-tight">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                  <span className="text-sm font-medium text-th-accent-soft">
                    {exp.company}
                  </span>
                  {exp.current && (
                    <span className="text-xs text-th-muted flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-th-secondary" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-th-border">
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

      {/* Education, Technical Stack & Key Systems Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Education + Technical Skills */}
        <div className="lg:col-span-5 clean-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-th-text font-medium text-sm">
              <GraduationCap className="w-4 h-4 text-th-accent-soft" />
              <span>Education &amp; Credentials</span>
            </div>

            <div className="space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-medium text-th-text">
                      {edu.institution}
                    </span>
                    <span className="text-[11px] font-mono text-th-accent-soft">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs text-th-muted">{edu.degree}</p>
                  {edu.location && (
                    <p className="text-[11px] text-th-subtle">{edu.location}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-th-border space-y-3">
            <div className="flex items-center gap-2 text-th-text font-medium text-sm">
              <Code2 className="w-4 h-4 text-th-secondary" />
              <span>Core Technical Stack</span>
            </div>
            <div className="space-y-2.5">
              {TECHNICAL_SKILLS_DATA.map((group) => (
                <div key={group.id} className="space-y-1.5">
                  <div className="text-[11px] font-medium text-th-muted">
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-0.5 rounded-full bg-th-inset border border-th-border text-[11px] text-th-text font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CV Key Systems & Client Builds */}
        <div className="lg:col-span-7 clean-card rounded-3xl p-6 sm:p-7 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-th-text font-medium text-sm">
                <Sparkles className="w-4 h-4 text-th-accent-soft" />
                <span>Featured Systems &amp; Client Websites (CV Highlights)</span>
              </div>
              <span className="text-[11px] text-th-muted">React &bull; Node.js &bull; SQL / MongoDB</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CV_SYSTEM_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="p-4 rounded-2xl bg-th-inset border border-th-border hover:border-th-accent/45 transition-colors flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-medium text-th-text leading-snug">
                        {proj.title}
                      </h4>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-full bg-th-surface border border-th-border text-th-accent-soft hover:bg-th-accent hover:text-th-accent-fg transition-colors shrink-0"
                          title={`Visit ${proj.liveUrl}`}
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-th-secondary">
                      {proj.stack}
                    </div>
                    <p className="text-xs text-th-muted leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-th-border flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-th-muted">
              Want the full ATS-friendly resume for your team or HR?
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenProfile}
                className="px-4 py-2 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-xs font-medium text-th-text transition-colors"
              >
                Preview CV
              </button>
              <a
                href={PERSONAL_INFO.cvPdfUrl}
                download={PERSONAL_INFO.cvFileName}
                className="px-4 py-2 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-xs font-medium flex items-center gap-1.5 transition-colors shadow-violet-glow"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
