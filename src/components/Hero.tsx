import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Mail,
  MapPin,
  Phone
} from 'lucide-react';
import { COMPETENCY_CARDS, PERSONAL_INFO } from '../data/portfolioData';
import { FontPairingId, ThemeMode, ThemePaletteId } from '../data/themes';
import { ThemeSwitcher } from './ThemeSwitcher';
import { ProtectedAvatar } from './ProtectedAvatar';
import { WhatsAppAppIcon } from './SocialIcons';

interface HeroProps {
  onContactClick: () => void;
  onOpenProfile: () => void;
  currentPalette: ThemePaletteId;
  currentMode: ThemeMode;
  currentFont: FontPairingId;
  reducedMotion: boolean;
  highContrast: boolean;
  onSelectPalette: (palette: ThemePaletteId, coords?: { x: number; y: number }) => void;
  onSelectMode: (mode: ThemeMode, coords?: { x: number; y: number }) => void;
  onSelectFont: (font: FontPairingId) => void;
  onRandomTheme: (coords?: { x: number; y: number }) => void;
  onToggleReducedMotion: () => void;
  onToggleHighContrast: () => void;
}

const KINETIC_ROLES = [
  'Finance Assistant',
  'Account Officer',
  'Account Assistant',
  'Bookkeeper (QuickBooks)',
  "BBA Hon's (Finance)",
];

const MARQUEE_ITEMS = [
  'SAP S/4HANA',
  'QuickBooks Desktop',
  'EccountBook ERP',
  'Orbit ERP',
  'Microsoft Office & Excel',
  'Period-End Closing & Audit Support',
  'Petty Cash & Cash Books',
  'Accounts Payable (A/P) & Receivable (A/R)',
  'Monthly Bank Reconciliation',
  'Asset & Condemnation Valuation',
];

export const Hero: React.FC<HeroProps> = ({
  onContactClick,
  onOpenProfile,
  currentPalette,
  currentMode,
  currentFont,
  reducedMotion,
  highContrast,
  onSelectPalette,
  onSelectMode,
  onSelectFont,
  onRandomTheme,
  onToggleReducedMotion,
  onToggleHighContrast,
}) => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % KINETIC_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const activeCard = COMPETENCY_CARDS[activeCardIndex];

  return (
    <section id="top" className="relative pt-32 pb-10 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      {/* Executive Corporate Architecture Hero Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[760px] pointer-events-none select-none overflow-hidden"
      >
        <img
          src={PERSONAL_INFO.heroBg}
          alt=""
          className="w-full h-full object-cover object-center opacity-[0.22] dark:opacity-[0.26]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-th-bg/92 via-th-bg/75 to-th-bg/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-th-bg/50 via-transparent to-th-bg" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4 pb-16">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-th-surface border border-th-border shadow-clean-sm overflow-hidden">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-medium text-th-text shrink-0">
                  {PERSONAL_INFO.name}
                </span>
                <span className="text-th-subtle shrink-0">|</span>
                <div className="h-4 overflow-hidden flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={KINETIC_ROLES[roleIndex]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                      className="text-xs font-medium text-th-accent-soft whitespace-nowrap"
                    >
                      {KINETIC_ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-th-surface border border-th-border text-[11px] font-medium text-th-muted">
                <MapPin className="w-3 h-3 text-th-secondary" />
                <span>{PERSONAL_INFO.shortLocation}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] tracking-[-0.025em] text-th-text leading-[1.12]"
            >
              Precision in accounting,{' '}
              <span className="font-editorial text-[1.06em] text-gradient-clear">
                ERP operations &amp;
              </span>{' '}
              financial reporting.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-base sm:text-lg text-th-muted font-normal leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.summary}
            </motion.p>

            {/* Interactive UI Theme Studio */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="relative z-30"
            >
              <ThemeSwitcher
                currentPalette={currentPalette}
                currentMode={currentMode}
                currentFont={currentFont}
                reducedMotion={reducedMotion}
                highContrast={highContrast}
                onSelectPalette={onSelectPalette}
                onSelectMode={onSelectMode}
                onSelectFont={onSelectFont}
                onRandomTheme={onRandomTheme}
                onToggleReducedMotion={onToggleReducedMotion}
                onToggleHighContrast={onToggleHighContrast}
                variant="hero"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#experience"
                data-cursor="Experience"
                className="px-7 py-3.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-xs sm:text-sm flex items-center gap-2 transition-all duration-200 shadow-violet-glow hover:-translate-y-0.5"
              >
                <span>View Work Experience</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onContactClick}
                data-cursor="Contact"
                className="px-6 py-3.5 rounded-full bg-th-surface hover:bg-th-elevated border border-th-border hover:border-th-accent/50 text-th-text font-medium text-xs sm:text-sm flex items-center gap-2 shadow-clean-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4 text-th-accent-soft" />
              </button>

              <button
                onClick={onOpenProfile}
                data-cursor="View CV"
                className="px-4 py-3 text-xs sm:text-sm font-medium text-th-secondary hover:opacity-80 flex items-center gap-1.5 transition-opacity"
              >
                <FileText className="w-4 h-4" />
                <span>View / Print CV</span>
              </button>
            </motion.div>

            {/* Crisp Metrics Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="pt-7 border-t border-th-border grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl text-th-text tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-th-muted font-normal">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Executive Profile Card + Competency Deck */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Executive Profile Card */}
            <div className="clean-card rounded-3xl p-4 sm:p-5 flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-2 ring-th-accent/35 border border-th-surface shadow-clean-md">
                  <ProtectedAvatar className="w-full h-full" />
                </div>
                <span
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-th-surface"
                  title="Currently working as Finance Assistant"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg text-th-text truncate">
                    {PERSONAL_INFO.name}
                  </h3>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-th-positive font-medium shrink-0">
                    {PERSONAL_INFO.currentPeriod}
                  </span>
                </div>
                <p className="text-xs text-th-muted font-normal mt-0.5 line-clamp-2">
                  Current: <span className="text-th-text font-medium">{PERSONAL_INFO.currentRole}</span> at {PERSONAL_INFO.currentCompany}
                </p>
                <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-th-border">
                  <span className="text-[11px] text-th-muted truncate">
                    {PERSONAL_INFO.email}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="p-1.5 rounded-full bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border transition-colors"
                      title={`Email ${PERSONAL_INFO.email}`}
                      aria-label="Email"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="p-1.5 rounded-full bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border transition-colors"
                      title={`Call ${PERSONAL_INFO.phone}`}
                      aria-label="Phone"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full bg-th-inset hover:bg-[#25D366] text-[#25D366] hover:text-white border border-th-border transition-colors"
                      title="WhatsApp"
                      aria-label="WhatsApp"
                    >
                      <WhatsAppAppIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Finance Domain Strip */}
            <div className="clean-card rounded-3xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-medium text-th-muted">
                  Finance &amp; ERP Focus Areas
                </span>
                <a
                  href="#experience"
                  className="text-[11px] font-medium text-th-accent-soft hover:opacity-80 flex items-center gap-1"
                >
                  <span>Explore 6 Roles</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { src: PERSONAL_INFO.accountingBg, title: 'SAP & Closing', href: '#experience' },
                  { src: PERSONAL_INFO.strategyBg, title: 'Audit & Reports', href: '#experience' },
                  { src: PERSONAL_INFO.officeBg, title: 'ERP Systems', href: '#qualifications' },
                ].map((thumb) => (
                  <a
                    key={thumb.title}
                    href={thumb.href}
                    className="group relative h-20 rounded-xl overflow-hidden border border-th-border bg-th-inset"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <span className="absolute bottom-1.5 left-2 text-[10px] font-medium text-white truncate right-2">
                      {thumb.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Interactive Competency Deck */}
            <div className="clean-card rounded-3xl p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-th-border">
                <span className="text-xs text-th-muted font-medium">
                  Core Accounting Competencies
                </span>
                <div className="flex items-center gap-1.5">
                  {COMPETENCY_CARDS.map((card, idx) => (
                    <button
                      key={card.id}
                      onClick={() => setActiveCardIndex(idx)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                        idx === activeCardIndex
                          ? 'bg-th-accent text-th-accent-fg shadow-violet-glow'
                          : 'bg-th-inset text-th-muted hover:text-th-text border border-th-border'
                      }`}
                    >
                      {card.index}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-medium bg-th-accent/10 border-th-accent/30 text-th-accent-soft">
                        <span className="w-1.5 h-1.5 rounded-full bg-th-accent" />
                        {activeCard.label}
                      </span>
                      <h2 className="font-display text-2xl text-th-text tracking-tight pt-1">
                        {activeCard.title}
                      </h2>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-display text-xl sm:text-2xl tracking-tight text-th-accent-soft">
                        {activeCard.metric}
                      </div>
                      <div className="text-[11px] text-th-muted font-normal">
                        {activeCard.metricSub}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-th-muted font-normal leading-relaxed">
                    {activeCard.summary}
                  </p>

                  <div className="space-y-2 pt-1">
                    {activeCard.highlights.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-th-inset border border-th-border text-xs text-th-text font-medium"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0 text-th-positive" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-3 border-t border-th-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {COMPETENCY_CARDS.map((card, idx) => (
                    <button
                      key={card.id}
                      onClick={() => setActiveCardIndex(idx)}
                      aria-label={`Select ${card.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeCardIndex ? 'w-6 bg-th-accent' : 'w-2 bg-th-border hover:bg-th-subtle'
                      }`}
                    />
                  ))}
                </div>
                <a
                  href="#qualifications"
                  className="text-xs text-th-accent-soft hover:opacity-80 font-medium flex items-center gap-1"
                >
                  <span>Skills &amp; Education</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Crisp Marquee Strip */}
        <div className="border-y border-th-border bg-th-surface/60 py-4 overflow-hidden mask-edges">
          <div className="flex w-max animate-marquee-slow gap-10 items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div key={i} className="flex items-center gap-10 shrink-0">
                <span className="text-xs sm:text-sm font-normal text-th-muted tracking-wide">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-th-accent/80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
