import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  X,
  Compass,
  Layers,
  Palette,
  Sun,
  Moon,
  Shuffle,
  FileText,
  Mail,
  Type,
  Accessibility,
  ArrowRight,
  Command
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';
import { FONT_PAIRINGS, FontPairingId, PORTFOLIO_THEMES, ThemeMode, ThemePaletteId } from '../data/themes';
import { WhatsAppAppIcon } from './SocialIcons';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  currentPalette: ThemePaletteId;
  currentMode: ThemeMode;
  currentFont: FontPairingId;
  reducedMotion: boolean;
  highContrast: boolean;
  onSelectPalette: (palette: ThemePaletteId, coords?: { x: number; y: number }) => void;
  onSelectMode: (mode: ThemeMode, coords?: { x: number; y: number }) => void;
  onSelectFont: (font: FontPairingId) => void;
  onToggleReducedMotion: () => void;
  onToggleHighContrast: () => void;
  onRandomTheme: (coords?: { x: number; y: number }) => void;
  onOpenProfile: () => void;
  onOpenProject: (projectId: string) => void;
}

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Quick Actions' | 'Projects' | 'Themes' | 'Typography';
  label: string;
  sublabel?: string;
  keywords: string;
  icon: React.ReactNode;
  active?: boolean;
  action: (coords?: { x: number; y: number }) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  currentPalette,
  currentMode,
  currentFont,
  reducedMotion,
  highContrast,
  onSelectPalette,
  onSelectMode,
  onSelectFont,
  onToggleReducedMotion,
  onToggleHighContrast,
  onRandomTheme,
  onOpenProfile,
  onOpenProject,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const jumpToSection = (id: string) => {
    onClose();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-top', group: 'Navigation', label: 'Go to Top / Hero', sublabel: 'Overview & Role Cycler', keywords: 'hero top home start', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('top') },
      { id: 'nav-about', group: 'Navigation', label: 'Core Capabilities (Bento Grid)', sublabel: 'Engineering, Ads, Studio & Live Clock', keywords: 'about expertise bento capabilities', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('about') },
      { id: 'nav-exp', group: 'Navigation', label: 'Experience, Current Role & Education', sublabel: `${PERSONAL_INFO.currentRole} • ${PERSONAL_INFO.currentCompany}`, keywords: 'experience current role job time tech macmark khas tech education degree bzu', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('experience') },
      { id: 'nav-services', group: 'Navigation', label: 'Services & Deliverables', sublabel: '4 Core Service Pillars', keywords: 'services matrix offerings', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('services') },
      { id: 'nav-projects', group: 'Navigation', label: 'Live Projects & Case Studies', sublabel: `${PROJECTS_DATA.length} Deployed Works`, keywords: 'projects work portfolio case study', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('projects') },
      { id: 'nav-terminal', group: 'Navigation', label: 'Interactive Studio Terminal', sublabel: 'CLI Skills Explorer', keywords: 'terminal cli console bash', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('terminal') },
      { id: 'nav-packages', group: 'Navigation', label: 'Engagement Packages', sublabel: 'Transparent Pricing Tiers', keywords: 'pricing packages plans cost', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('packages') },
      { id: 'nav-roi', group: 'Navigation', label: 'Meta Ads ROI Calculator', sublabel: 'Monthly ROAS Estimator', keywords: 'roi calculator meta ads budget', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('roi') },
      { id: 'nav-faq', group: 'Navigation', label: 'Frequently Asked Questions', sublabel: 'Timelines, Ownership & Workflow', keywords: 'faq questions answers help', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('faq') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact & Book Discovery Call', sublabel: 'Inquiry Form & WhatsApp Sync', keywords: 'contact hire email call slot', icon: <Compass className="w-4 h-4 text-th-accent-soft" />, action: () => jumpToSection('contact') },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-mode',
        group: 'Quick Actions',
        label: `Switch to ${currentMode === 'light' ? 'Dark' : 'Light'} Mode`,
        sublabel: `Currently in ${currentMode} mode`,
        keywords: 'dark light mode theme toggle appearance',
        icon: currentMode === 'light' ? <Moon className="w-4 h-4 text-th-accent-soft" /> : <Sun className="w-4 h-4 text-amber-500" />,
        action: (coords) => onSelectMode(currentMode === 'light' ? 'dark' : 'light', coords),
      },
      {
        id: 'act-random-theme',
        group: 'Quick Actions',
        label: 'Surprise Me: Random Color Theme',
        sublabel: `Explore all ${PORTFOLIO_THEMES.length} palettes`,
        keywords: 'random surprise theme color palette',
        icon: <Shuffle className="w-4 h-4 text-th-secondary" />,
        action: (coords) => onRandomTheme(coords),
      },
      {
        id: 'act-cv',
        group: 'Quick Actions',
        label: 'View Interactive CV / Resume',
        sublabel: 'Experience, Skills, Education & Print',
        keywords: 'cv resume view profile',
        icon: <FileText className="w-4 h-4 text-th-secondary" />,
        action: () => {
          onClose();
          onOpenProfile();
        },
      },
      {
        id: 'act-cv-download',
        group: 'Quick Actions',
        label: 'Download CV (PDF File)',
        sublabel: PERSONAL_INFO.cvFileName,
        keywords: 'download cv resume pdf file',
        icon: <FileText className="w-4 h-4 text-th-positive" />,
        action: () => {
          onClose();
          const a = document.createElement('a');
          a.href = PERSONAL_INFO.cvPdfUrl;
          a.download = PERSONAL_INFO.cvFileName;
          a.click();
        },
      },
      {
        id: 'act-wa',
        group: 'Quick Actions',
        label: 'Chat Directly on WhatsApp',
        sublabel: PERSONAL_INFO.phoneFormatted,
        keywords: 'whatsapp chat message phone',
        icon: <WhatsAppAppIcon className="w-4 h-4 text-[#25D366]" />,
        action: () => {
          onClose();
          window.open(PERSONAL_INFO.whatsapp, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        sublabel: PERSONAL_INFO.email,
        keywords: 'copy email gmail address',
        icon: <Mail className="w-4 h-4 text-th-accent-soft" />,
        action: () => {
          navigator.clipboard.writeText(PERSONAL_INFO.email);
          onClose();
        },
      },
      {
        id: 'act-motion',
        group: 'Quick Actions',
        label: reducedMotion ? 'Enable Full Animations' : 'Enable Reduced Motion (A11y)',
        sublabel: 'Accessibility motion preference',
        keywords: 'accessibility reduced motion animation a11y',
        icon: <Accessibility className="w-4 h-4 text-th-positive" />,
        active: reducedMotion,
        action: () => onToggleReducedMotion(),
      },
      {
        id: 'act-contrast',
        group: 'Quick Actions',
        label: highContrast ? 'Disable High Contrast Borders' : 'Enable High Contrast Borders (A11y)',
        sublabel: 'WCAG border emphasis',
        keywords: 'accessibility high contrast wcag a11y',
        icon: <Accessibility className="w-4 h-4 text-th-positive" />,
        active: highContrast,
        action: () => onToggleHighContrast(),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS_DATA.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      sublabel: `${p.categoryLabel} • ${p.metrics}`,
      keywords: `${p.title} ${p.categoryLabel} ${p.tags.join(' ')}`,
      icon: <Layers className="w-4 h-4 text-th-secondary" />,
      action: () => {
        onClose();
        onOpenProject(p.id);
      },
    }));

    const fontItems: CommandItem[] = FONT_PAIRINGS.map((f) => ({
      id: `font-${f.id}`,
      group: 'Typography',
      label: `Font: ${f.name}`,
      sublabel: f.description,
      keywords: `font typography ${f.name} ${f.description}`,
      icon: <Type className="w-4 h-4 text-th-accent-soft" />,
      active: currentFont === f.id,
      action: () => onSelectFont(f.id),
    }));

    const themeItems: CommandItem[] = PORTFOLIO_THEMES.map((t) => {
      const sw = currentMode === 'light' ? t.light : t.dark;
      return {
        id: `theme-${t.id}`,
        group: 'Themes',
        label: `Theme: ${t.name}`,
        sublabel: `${t.category} • ${t.description}`,
        keywords: `theme color palette ${t.name} ${t.category}`,
        active: currentPalette === t.id,
        icon: (
          <span
            className="w-4 h-4 rounded-full border border-black/15 shrink-0"
            style={{
              background: `linear-gradient(135deg, ${sw.accent} 50%, ${sw.secondary} 50%)`,
            }}
          />
        ),
        action: (coords) => onSelectPalette(t.id, coords),
      };
    });

    return [...actionItems, ...navItems, ...projectItems, ...fontItems, ...themeItems];
  }, [
    currentMode,
    currentPalette,
    currentFont,
    reducedMotion,
    highContrast,
    onSelectMode,
    onSelectPalette,
    onSelectFont,
    onRandomTheme,
    onToggleReducedMotion,
    onToggleHighContrast,
    onOpenProfile,
    onOpenProject,
    onClose,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 18);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.sublabel && item.sublabel.toLowerCase().includes(q)) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups = ['Quick Actions', 'Navigation', 'Projects', 'Typography', 'Themes'] as const;

  return (
    <AnimatePresence>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[65] flex items-start justify-center pt-20 sm:pt-24 p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-2xl rounded-3xl bg-th-surface border border-th-border shadow-clean-lg overflow-hidden"
          >
            {/* Search Bar */}
            <div className="px-5 py-4 border-b border-th-border flex items-center gap-3 bg-th-inset/70">
              <Search className="w-4 h-4 text-th-accent-soft shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, 24 themes, sections, fonts, or actions..."
                className="flex-1 bg-transparent border-none text-sm text-th-text placeholder-th-subtle focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-th-surface border border-th-border text-[10px] font-mono text-th-muted">
                ESC
              </kbd>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-th-muted hover:text-th-text"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-xs text-th-muted">
                  No matching commands or themes found for "{query}".
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="space-y-1">
                      <div className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-th-subtle">
                        {group}
                      </div>
                      {groupItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={(e) => item.action({ x: e.clientX, y: e.clientY })}
                          className={`w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between gap-3 transition-colors ${
                            item.active
                              ? 'bg-th-accent/15 border border-th-accent/40'
                              : 'hover:bg-th-inset border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-th-inset border border-th-border flex items-center justify-center shrink-0">
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-medium text-th-text truncate">
                                {item.label}
                              </div>
                              {item.sublabel && (
                                <div className="text-[11px] text-th-muted truncate">
                                  {item.sublabel}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {item.active && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-th-accent text-th-accent-fg font-medium">
                                Active
                              </span>
                            )}
                            <ArrowRight className="w-3.5 h-3.5 text-th-subtle" />
                          </div>
                        </button>
                      ))}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-5 py-2.5 bg-th-inset/80 border-t border-th-border flex items-center justify-between text-[11px] text-th-muted">
              <span className="flex items-center gap-1.5">
                <Command className="w-3 h-3 text-th-accent-soft" />
                <span>Quick Command Studio</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Palette className="w-3 h-3 text-th-secondary" />
                <span>{PORTFOLIO_THEMES.length} Light &amp; Dark Themes Ready</span>
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
