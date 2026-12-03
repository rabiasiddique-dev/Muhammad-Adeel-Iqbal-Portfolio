import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle, FileText, Search } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FontPairingId, ThemeMode, ThemePaletteId } from '../data/themes';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  onContactClick: () => void;
  onOpenProfile: () => void;
  onOpenCommandPalette: () => void;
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

export const Navbar: React.FC<NavbarProps> = ({
  onContactClick,
  onOpenProfile,
  onOpenCommandPalette,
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Expertise', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#projects' },
    { label: 'Packages', href: '#packages' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 print:hidden ${scrolled
        ? 'py-3 bg-th-bg/90 backdrop-blur-xl border-b border-th-border shadow-clean-sm'
        : 'py-5 bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Mark */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-th-accent to-th-secondary p-[1.5px] shadow-clean-sm group-hover:scale-105 transition-transform duration-300">
              <img
                src={PERSONAL_INFO.avatar}
                alt={PERSONAL_INFO.name}
                className="w-full h-full rounded-full object-cover object-[50%_18%] bg-th-bg"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-[15px] tracking-tight text-th-text leading-snug">
                Rabia <span className="font-editorial text-[17px] text-th-accent-soft">Siddique</span>
              </span>
              <span className="text-[11px] text-th-muted font-normal">
                Full-Stack &bull; Meta Ads &bull; Creative
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-th-surface/90 px-2 py-1.5 rounded-full border border-th-border shadow-clean-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-medium text-th-muted hover:text-th-text hover:bg-th-elevated rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenCommandPalette}
              className="px-3 py-2 rounded-full border border-th-border bg-th-surface hover:border-th-accent/50 text-xs font-medium text-th-muted hover:text-th-text flex items-center gap-1.5 transition-colors shadow-clean-sm"
              title="Open Quick Command Palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-th-accent-soft" />
              <kbd className="hidden xl:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-th-inset border border-th-border">
                Ctrl K
              </kbd>
            </button>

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
              variant="navbar"
            />

            <button
              onClick={onOpenProfile}
              className="px-3 py-2 rounded-full border border-th-border bg-th-surface hover:border-th-accent/50 text-xs font-medium text-th-text flex items-center gap-1.5 transition-colors shadow-clean-sm"
              title="View Executive CV / Profile"
            >
              <FileText className="w-3.5 h-3.5 text-th-secondary" />
              <span>CV</span>
            </button>

            <button
              onClick={onContactClick}
              data-cursor="Let's Talk"
              className="px-5 py-2.5 rounded-full text-xs font-medium text-th-accent-fg bg-th-accent hover:bg-th-accent-hover transition-all duration-200 shadow-violet-glow flex items-center gap-1.5"
            >
              <span>Let’s Collaborate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Action + Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenCommandPalette}
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-th-text shadow-clean-sm"
              aria-label="Open Command Palette"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-th-surface border border-th-border text-th-text shadow-clean-sm"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-th-surface border-b border-th-border px-6 py-6 mt-2 space-y-4 shadow-2xl"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-th-text hover:bg-th-accent/15 hover:text-th-accent-soft transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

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
              variant="mobile"
            />

            <div className="pt-4 border-t border-th-border flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProfile();
                }}
                className="w-full py-2.5 rounded-full border border-th-border bg-th-inset text-xs font-medium text-th-text flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-th-secondary" />
                <span>View CV / Profile PDF</span>
              </button>
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 rounded-full border border-th-border bg-th-inset text-xs font-medium text-th-text hover:text-th-positive flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-th-positive" />
                Chat on WhatsApp
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-2.5 rounded-full bg-th-accent text-th-accent-fg font-medium text-xs flex items-center justify-center gap-2 shadow-violet-glow"
              >
                <span>Let’s Collaborate</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
