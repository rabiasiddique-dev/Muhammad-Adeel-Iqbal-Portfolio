import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Download
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FontPairingId, ThemeMode, ThemePaletteId } from '../data/themes';
import { ThemeSwitcher } from './ThemeSwitcher';
import {
  VercelIcon,
  GitHubAppIcon,
  LinkedInAppIcon,
  FacebookAppIcon
} from './SocialIcons';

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
  'Full-Stack Custom Developer',
  'Meta Ads Growth Strategist',
  'Social & Client Manager',
  'Canva & CapCut Producer',
];

const CAPABILITY_CARDS = [
  {
    id: 'fullstack',
    index: '01',
    label: 'Custom Web Development',
    title: 'Tailored Digital Products',
    metric: '1.5+ Years',
    metricSub: 'Custom Architecture',
    accent: 'text-th-accent-soft',
    accentBg: 'bg-th-accent/10 border-th-accent/30',
    dotColor: 'bg-th-accent',
    summary: 'Bespoke web applications, dashboards, and high-converting storefronts built from scratch for speed and reliability.',
    highlights: ['Custom Frontend & Backend', 'Payment & API Integrations', 'Mobile-First Speed Optimization'],
  },
  {
    id: 'meta',
    index: '02',
    label: 'Meta Ads & Paid Growth',
    title: 'Performance Ad Funnels',
    metric: '4.6x',
    metricSub: 'Average Client ROAS',
    accent: 'text-th-positive',
    accentBg: 'bg-emerald-500/10 border-emerald-500/30',
    dotColor: 'bg-th-positive',
    summary: 'Data-backed Facebook & Instagram campaigns engineered to acquire qualified leads and scale e-commerce revenue.',
    highlights: ['Full-Funnel Audience Targeting', 'Pixel & Conversions API Setup', 'Daily ROAS & Bid Scaling'],
  },
  {
    id: 'social',
    index: '03',
    label: 'Social Media & Clients',
    title: 'Brand & Client Stewardship',
    metric: '99%',
    metricSub: 'Client Retention Rate',
    accent: 'text-th-secondary',
    accentBg: 'bg-th-secondary/10 border-th-secondary/30',
    dotColor: 'bg-th-secondary',
    summary: 'End-to-end social page growth, responsive inbox conversion, and transparent client communication workflows.',
    highlights: ['Content Calendar & Publishing', 'Customer & Lead Handling', 'Structured Milestone Reporting'],
  },
  {
    id: 'creative',
    index: '04',
    label: 'Canva & CapCut Production',
    title: 'High-Retention Visuals',
    metric: '850K+',
    metricSub: 'Organic & Ad Views',
    accent: 'text-th-accent-soft',
    accentBg: 'bg-th-accent/10 border-th-accent/30',
    dotColor: 'bg-th-accent',
    summary: 'Scroll-stopping short-form reels, dynamic captions, and cohesive Canva brand templates built for engagement.',
    highlights: ['CapCut Viral Reels & Hooks', 'Canva Brand Kits & Carousels', 'Ad Creative Design Systems'],
  },
];

const MARQUEE_ITEMS = [
  'Custom Web Applications',
  'Meta Ads Strategy',
  'Social Page Management',
  'Canva Brand Systems',
  'CapCut Video Production',
  'Client Relationship Handling',
  'E-Commerce Conversion Funnels',
  'Full-Stack Architecture',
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

  const activeCard = CAPABILITY_CARDS[activeCardIndex];

  return (
    <section className="relative pt-32 pb-10 px-4 sm:px-6 lg:px-8 overflow-x-clip">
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
                  Rabia Siddique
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

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-medium text-th-positive">
                Available for Freelance Projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] tracking-[-0.025em] text-th-text leading-[1.12]"
            >
              Crafting bespoke web products{' '}
              <span className="font-editorial text-[1.06em] text-gradient-clear">
                &amp; scaling digital brands
              </span>{' '}
              that convert.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-base sm:text-lg text-th-muted font-normal leading-relaxed max-w-2xl"
            >
              I combine <span className="text-th-text font-medium">1.5+ years of custom full-stack development</span> with <span className="text-th-text font-medium">Meta Ads strategy</span>, <span className="text-th-text font-medium">social media &amp; client management</span>, and <span className="text-th-text font-medium">Canva &amp; CapCut creative production</span>.
            </motion.p>

            {/* Interactive UI Theme Studio (Light/Dark + 24 Palettes + Fonts) */}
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
                href="#projects"
                data-cursor="Explore Work"
                className="px-7 py-3.5 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg font-medium text-xs sm:text-sm flex items-center gap-2 transition-all duration-200 shadow-violet-glow hover:-translate-y-0.5"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onContactClick}
                data-cursor="Start Project"
                className="px-6 py-3.5 rounded-full bg-th-surface hover:bg-th-elevated border border-th-border hover:border-th-accent/50 text-th-text font-medium text-xs sm:text-sm flex items-center gap-2 shadow-clean-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Request a Proposal</span>
                <ArrowUpRight className="w-4 h-4 text-th-accent-soft" />
              </button>

              <button
                onClick={onOpenProfile}
                data-cursor="View CV"
                className="px-4 py-3 text-xs sm:text-sm font-medium text-th-secondary hover:opacity-80 flex items-center gap-1.5 transition-opacity"
              >
                <FileText className="w-4 h-4" />
                <span>View CV</span>
              </button>

              <a
                href={PERSONAL_INFO.cvPdfUrl}
                download={PERSONAL_INFO.cvFileName}
                className="px-4 py-2.5 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-xs font-medium text-th-text flex items-center gap-1.5 transition-colors"
                title="Download Rabia Siddique CV (PDF)"
              >
                <Download className="w-3.5 h-3.5 text-th-accent-soft" />
                <span>Download PDF</span>
              </a>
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
                  <div className="font-display text-2xl sm:text-3xl text-th-text tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-th-muted font-normal">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Portrait Intro + Interactive Capability Deck */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Executive Portrait Banner */}
            <div className="clean-card rounded-3xl p-4 flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-th-accent/40 shadow-clean-sm">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-th-surface" title="Available for work" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg text-th-text truncate">
                    {PERSONAL_INFO.name}
                  </h3>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-th-accent/15 border border-th-accent/30 text-th-accent-soft font-medium shrink-0">
                    1.5+ Yrs Exp
                  </span>
                </div>
                <p className="text-xs text-th-muted font-normal mt-0.5 line-clamp-2">
                  Currently: <span className="text-th-text font-medium">{PERSONAL_INFO.currentRole}</span> at {PERSONAL_INFO.currentCompany}
                </p>
                <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-th-border">
                  <span className="text-[11px] text-th-positive font-medium">
                    Available for Freelancing Projects
                  </span>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={PERSONAL_INFO.vercel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border transition-colors"
                      title="Vercel Projects"
                    >
                      <VercelIcon className="w-3 h-3" />
                    </a>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border transition-colors"
                      title="GitHub"
                    >
                      <GitHubAppIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full bg-th-inset hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white border border-th-border transition-colors"
                      title="LinkedIn"
                    >
                      <LinkedInAppIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full bg-th-inset hover:bg-[#1877F2] text-[#1877F2] hover:text-white border border-th-border transition-colors"
                      title="Facebook Page"
                    >
                      <FacebookAppIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Live Work Preview Strip */}
            <div className="clean-card rounded-3xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-medium text-th-muted">
                  Recent Live Visuals
                </span>
                <a
                  href="#projects"
                  className="text-[11px] font-medium text-th-accent-soft hover:opacity-80 flex items-center gap-1"
                >
                  <span>See all 12</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { src: '/images/projects/appsgrid.jpg', title: 'AppsGrid AI' },
                  { src: '/images/projects/volcanos.jpg', title: 'Volcanos' },
                  { src: '/images/studio/creative-studio.jpg', title: 'Studio Reels' },
                ].map((thumb) => (
                  <a
                    key={thumb.title}
                    href="#projects"
                    className="group relative h-20 rounded-xl overflow-hidden border border-th-border bg-th-inset"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute bottom-1.5 left-2 text-[10px] font-medium text-white truncate right-2">
                      {thumb.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="clean-card rounded-3xl p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-th-border">
                <span className="text-xs text-th-muted font-medium">
                  Core Disciplines
                </span>
                <div className="flex items-center gap-1.5">
                  {CAPABILITY_CARDS.map((card, idx) => (
                    <button
                      key={card.id}
                      onClick={() => setActiveCardIndex(idx)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${idx === activeCardIndex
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
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-medium ${activeCard.accentBg} ${activeCard.accent}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${activeCard.dotColor}`} />
                        {activeCard.label}
                      </span>
                      <h2 className="font-display text-2xl text-th-text tracking-tight pt-1">
                        {activeCard.title}
                      </h2>
                    </div>

                    <div className="text-right shrink-0">
                      <div className={`font-display text-2xl sm:text-3xl tracking-tight ${activeCard.accent}`}>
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
                        <Check className={`w-3.5 h-3.5 shrink-0 ${activeCard.accent}`} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-3 border-t border-th-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {CAPABILITY_CARDS.map((card, idx) => (
                    <button
                      key={card.id}
                      onClick={() => setActiveCardIndex(idx)}
                      aria-label={`Select ${card.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeCardIndex ? 'w-6 bg-th-accent' : 'w-2 bg-th-border hover:bg-th-subtle'
                        }`}
                    />
                  ))}
                </div>
                <a
                  href="#services"
                  className="text-xs text-th-accent-soft hover:opacity-80 font-medium flex items-center gap-1"
                >
                  <span>Explore all services</span>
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
