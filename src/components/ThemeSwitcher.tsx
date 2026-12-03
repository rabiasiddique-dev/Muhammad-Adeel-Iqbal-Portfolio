import React, { useState, useRef, useEffect } from 'react';
import {
  Palette,
  Check,
  Sun,
  Moon,
  ChevronDown,
  Sparkles,
  Search,
  Shuffle,
  Type,
  Accessibility
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FONT_PAIRINGS,
  FontPairingId,
  PORTFOLIO_THEMES,
  ThemeMode,
  ThemePalette,
  ThemePaletteId
} from '../data/themes';

interface ThemeSwitcherProps {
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
  variant?: 'navbar' | 'hero' | 'dock' | 'mobile';
}

const CATEGORIES: Array<'All' | ThemePalette['category']> = [
  'All',
  'Studio',
  'Tech',
  'Luxury',
  'Vibrant',
  'Minimal',
];

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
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
  variant = 'navbar',
}) => {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | ThemePalette['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const active = PORTFOLIO_THEMES.find((t) => t.id === currentPalette) || PORTFOLIO_THEMES[0];

  const getSwatches = (theme: ThemePalette) =>
    currentMode === 'light' ? theme.light : theme.dark;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredThemes = PORTFOLIO_THEMES.filter((t) => {
    const matchCategory = activeCategory === 'All' || t.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.shortName.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const activeSwatches = getSwatches(active);

  const renderGalleryPopover = (positionClass: string) => (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.18 }}
          className={`${positionClass} w-[min(22rem,calc(100vw-2rem))] sm:w-[29rem] rounded-2xl bg-th-surface/95 border border-th-border shadow-clean-lg p-3.5 space-y-3 z-50 backdrop-blur-xl`}
        >
          {/* Header + Mode Segmented Switch + Randomize */}
          <div className="pb-2.5 border-b border-th-border flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-medium text-th-text flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-th-accent-soft" />
                <span>UI Theme Studio</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-th-accent/15 text-th-accent-soft font-medium">
                  {PORTFOLIO_THEMES.length} Themes
                </span>
              </div>
              <p className="text-[10px] text-th-muted mt-0.5">
                Light &amp; Dark modes, font pairings &amp; accessibility
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={(e) => onRandomTheme({ x: e.clientX, y: e.clientY })}
                className="px-2.5 py-1 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-[10px] font-medium text-th-text flex items-center gap-1 transition-colors"
                title="Pick a random color theme"
              >
                <Shuffle className="w-2.5 h-2.5 text-th-secondary" />
                <span>Surprise</span>
              </button>

              <div className="inline-flex items-center p-0.5 rounded-full bg-th-inset border border-th-border">
                <button
                  type="button"
                  onClick={(e) => onSelectMode('light', { x: e.clientX, y: e.clientY })}
                  className={`px-2 py-1 rounded-full text-[10px] font-medium flex items-center gap-1 transition-colors ${
                    currentMode === 'light'
                      ? 'bg-th-accent text-th-accent-fg shadow-sm'
                      : 'text-th-muted hover:text-th-text'
                  }`}
                >
                  <Sun className="w-2.5 h-2.5" />
                  Light
                </button>
                <button
                  type="button"
                  onClick={(e) => onSelectMode('dark', { x: e.clientX, y: e.clientY })}
                  className={`px-2 py-1 rounded-full text-[10px] font-medium flex items-center gap-1 transition-colors ${
                    currentMode === 'dark'
                      ? 'bg-th-accent text-th-accent-fg shadow-sm'
                      : 'text-th-muted hover:text-th-text'
                  }`}
                >
                  <Moon className="w-2.5 h-2.5" />
                  Dark
                </button>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-th-subtle absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search 24 themes (e.g. Rose, Emerald, Swiss)..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-th-inset border border-th-border text-xs text-th-text placeholder-th-subtle focus:outline-none focus:border-th-accent"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-th-accent text-th-accent-fg'
                    : 'bg-th-inset text-th-muted hover:text-th-text border border-th-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 24-Theme Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-52 overflow-y-auto pr-1">
            {filteredThemes.map((theme) => {
              const isSelected = theme.id === currentPalette;
              const sw = getSwatches(theme);
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={(e) => onSelectPalette(theme.id, { x: e.clientX, y: e.clientY })}
                  className={`p-2 rounded-xl text-left flex items-center gap-2 transition-all border ${
                    isSelected
                      ? 'bg-th-accent/15 border-th-accent shadow-clean-sm'
                      : 'bg-th-inset/50 hover:bg-th-inset border-th-border/70 hover:border-th-accent/40'
                  }`}
                  title={theme.description}
                >
                  <span
                    className="w-6 h-6 rounded-lg border border-black/15 shrink-0 shadow-sm flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${sw.bg} 30%, ${sw.accent} 30%, ${sw.accent} 70%, ${sw.secondary} 70%)`,
                    }}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white drop-shadow" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-th-text truncate">
                      {theme.shortName}
                    </div>
                    <div className="text-[9px] text-th-muted truncate">
                      {theme.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Typography Pairing & Accessibility Controls */}
          <div className="pt-2.5 border-t border-th-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <Type className="w-3 h-3 text-th-secondary mr-0.5" />
              {FONT_PAIRINGS.map((font) => (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => onSelectFont(font.id)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-medium border transition-colors ${
                    currentFont === font.id
                      ? 'bg-th-accent/15 border-th-accent text-th-text'
                      : 'bg-th-inset border-th-border text-th-muted hover:text-th-text'
                  }`}
                  title={font.description}
                >
                  {font.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleReducedMotion}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium border flex items-center gap-1 transition-colors ${
                  reducedMotion
                    ? 'bg-th-accent text-th-accent-fg border-th-accent'
                    : 'bg-th-inset border-th-border text-th-muted hover:text-th-text'
                }`}
                title="Toggle Reduced Motion (Accessibility)"
              >
                <Accessibility className="w-2.5 h-2.5" />
                <span>Reduced Motion</span>
              </button>
              <button
                type="button"
                onClick={onToggleHighContrast}
                className={`px-2 py-0.5 rounded-full text-[10px] font-medium border transition-colors ${
                  highContrast
                    ? 'bg-th-accent text-th-accent-fg border-th-accent'
                    : 'bg-th-inset border-th-border text-th-muted hover:text-th-text'
                }`}
                title="Toggle High Contrast Borders (Accessibility)"
              >
                Contrast
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (variant === 'hero') {
    const heroQuickThemes = PORTFOLIO_THEMES.slice(0, 6);
    const isActiveInQuick = heroQuickThemes.some((t) => t.id === currentPalette);

    return (
      <div ref={containerRef} className="relative">
        <div className="p-2.5 sm:p-3 rounded-2xl bg-th-surface/90 border border-th-border shadow-clean-sm flex flex-wrap items-center gap-2 max-w-2xl backdrop-blur-md">
          {/* Light / Dark Segmented Toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-th-inset border border-th-border">
            <button
              type="button"
              onClick={(e) => onSelectMode('light', { x: e.clientX, y: e.clientY })}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all ${
                currentMode === 'light'
                  ? 'bg-th-accent text-th-accent-fg shadow-sm'
                  : 'text-th-muted hover:text-th-text'
              }`}
            >
              <Sun className="w-3 h-3" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={(e) => onSelectMode('dark', { x: e.clientX, y: e.clientY })}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all ${
                currentMode === 'dark'
                  ? 'bg-th-accent text-th-accent-fg shadow-sm'
                  : 'text-th-muted hover:text-th-text'
              }`}
            >
              <Moon className="w-3 h-3" />
              <span>Dark</span>
            </button>
          </div>

          <span className="hidden sm:inline text-th-border">|</span>

          {/* Quick Theme Pills + Active Theme Indicator */}
          <div className="flex flex-wrap items-center gap-1.5">
            {heroQuickThemes.map((theme) => {
              const isSelected = theme.id === currentPalette;
              const sw = getSwatches(theme);
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={(e) => onSelectPalette(theme.id, { x: e.clientX, y: e.clientY })}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all duration-200 ${
                    isSelected
                      ? 'bg-th-accent/15 border-th-accent text-th-text shadow-clean-sm'
                      : 'bg-th-inset/70 border-th-border text-th-muted hover:text-th-text hover:border-th-accent/50'
                  }`}
                  title={`${theme.name} (${currentMode} mode)`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${sw.accent} 50%, ${sw.secondary} 50%)`,
                    }}
                  />
                  <span>{theme.shortName}</span>
                </button>
              );
            })}

            {!isActiveInQuick && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border bg-th-accent/15 border-th-accent text-th-text shadow-clean-sm">
                <span
                  className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${activeSwatches.accent} 50%, ${activeSwatches.secondary} 50%)`,
                  }}
                />
                <span>{active.shortName}</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-th-accent text-th-accent-fg hover:bg-th-accent-hover transition-colors shadow-clean-sm"
            >
              <Sparkles className="w-3 h-3" />
              <span>All {PORTFOLIO_THEMES.length} Themes</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {renderGalleryPopover('absolute left-0 top-full mt-2.5')}
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-th-muted flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-th-accent-soft" />
            {active.shortName} ({PORTFOLIO_THEMES.length} Themes)
          </span>
          <div className="inline-flex items-center p-0.5 rounded-full bg-th-inset border border-th-border">
            <button
              type="button"
              onClick={(e) => onSelectMode('light', { x: e.clientX, y: e.clientY })}
              className={`px-2.5 py-1 rounded-full text-[10px] font-medium flex items-center gap-1 ${
                currentMode === 'light' ? 'bg-th-accent text-th-accent-fg' : 'text-th-muted'
              }`}
            >
              <Sun className="w-3 h-3" />
              Light
            </button>
            <button
              type="button"
              onClick={(e) => onSelectMode('dark', { x: e.clientX, y: e.clientY })}
              className={`px-2.5 py-1 rounded-full text-[10px] font-medium flex items-center gap-1 ${
                currentMode === 'dark' ? 'bg-th-accent text-th-accent-fg' : 'text-th-muted'
              }`}
            >
              <Moon className="w-3 h-3" />
              Dark
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5 max-h-48 overflow-y-auto pr-1">
          {PORTFOLIO_THEMES.map((theme) => {
            const isSelected = theme.id === currentPalette;
            const sw = getSwatches(theme);
            return (
              <button
                key={theme.id}
                type="button"
                onClick={(e) => onSelectPalette(theme.id, { x: e.clientX, y: e.clientY })}
                className={`p-1.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                  isSelected
                    ? 'border-th-accent bg-th-inset shadow-clean-sm'
                    : 'border-th-border bg-th-inset/50 hover:border-th-accent/50'
                }`}
                title={theme.name}
              >
                <span
                  className="w-5 h-5 rounded-full border border-black/15 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${sw.accent} 50%, ${sw.secondary} 50%)`,
                  }}
                >
                  {isSelected && <Check className="w-3 h-3 text-white drop-shadow" />}
                </span>
                <span className="text-[10px] font-medium text-th-text truncate max-w-full">
                  {theme.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === 'dock') {
    const dockThemes = PORTFOLIO_THEMES.slice(0, 5);
    return (
      <div ref={containerRef} className="fixed bottom-5 left-5 z-40 hidden sm:block print:hidden">
        {renderGalleryPopover('absolute left-0 bottom-full mb-3')}

        <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-th-surface/95 border border-th-border shadow-clean-md backdrop-blur-xl">
          {/* Quick Light/Dark Toggle */}
          <button
            type="button"
            onClick={(e) =>
              onSelectMode(currentMode === 'light' ? 'dark' : 'light', {
                x: e.clientX,
                y: e.clientY,
              })
            }
            className="px-2.5 py-1.5 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-[11px] font-medium text-th-text flex items-center gap-1.5 transition-colors"
            title={`Switch to ${currentMode === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {currentMode === 'light' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden md:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-th-accent-soft" />
                <span className="hidden md:inline">Dark</span>
              </>
            )}
          </button>

          <span className="w-px h-4 bg-th-border mx-0.5" />

          {dockThemes.map((theme) => {
            const isSelected = theme.id === currentPalette;
            const sw = getSwatches(theme);
            return (
              <button
                key={theme.id}
                type="button"
                onClick={(e) => onSelectPalette(theme.id, { x: e.clientX, y: e.clientY })}
                title={`${theme.name} (${currentMode} mode)`}
                aria-label={`Switch to ${theme.name} theme`}
                className={`group relative flex items-center gap-1.5 rounded-full transition-all duration-200 ${
                  isSelected
                    ? 'px-2.5 py-1 bg-th-inset border border-th-accent text-th-text'
                    : 'p-1.5 hover:bg-th-elevated border border-transparent'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shrink-0 transition-transform group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${sw.accent} 50%, ${sw.secondary} 50%)`,
                  }}
                />
                {isSelected && (
                  <span className="text-[11px] font-medium text-th-text whitespace-nowrap">
                    {theme.shortName}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="px-2.5 py-1 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-[11px] font-medium flex items-center gap-1 transition-colors"
            title={`Browse all ${PORTFOLIO_THEMES.length} themes & fonts`}
          >
            <Palette className="w-3 h-3" />
            <span>+{PORTFOLIO_THEMES.length - dockThemes.length}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative flex items-center gap-1.5">
      {/* Direct 1-Click Light / Dark Mode Switch */}
      <button
        type="button"
        onClick={(e) =>
          onSelectMode(currentMode === 'light' ? 'dark' : 'light', {
            x: e.clientX,
            y: e.clientY,
          })
        }
        className="p-2 rounded-full border border-th-border bg-th-surface hover:border-th-accent/60 text-th-text transition-colors shadow-clean-sm"
        title={currentMode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        aria-label="Toggle Light or Dark mode"
      >
        {currentMode === 'light' ? (
          <Sun className="w-4 h-4 text-amber-500" />
        ) : (
          <Moon className="w-4 h-4 text-th-accent-soft" />
        )}
      </button>

      {/* 24-Theme Studio Dropdown */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="px-3 py-2 rounded-full border border-th-border bg-th-surface hover:border-th-accent/60 text-xs font-medium text-th-text flex items-center gap-2 transition-colors shadow-clean-sm"
        title={`Browse ${PORTFOLIO_THEMES.length} Light & Dark Themes`}
        aria-expanded={open}
      >
        <span
          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
          style={{
            background: `linear-gradient(135deg, ${activeSwatches.accent} 50%, ${activeSwatches.secondary} 50%)`,
          }}
        />
        <span className="hidden xl:inline">{active.shortName}</span>
        <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-th-inset border border-th-border text-th-muted">
          {PORTFOLIO_THEMES.length}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-th-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {renderGalleryPopover('absolute right-0 top-full mt-2.5')}
    </div>
  );
};
