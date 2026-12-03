import React, { useState, useEffect, useCallback } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { ParticleBackground } from './components/ParticleBackground';
import { CustomCursor } from './components/CustomCursor';
import { CommandPalette } from './components/CommandPalette';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoGrid } from './components/BentoGrid';
import { ExperienceSection } from './components/ExperienceSection';
import { ServicesMatrix } from './components/ServicesMatrix';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { PricingPackages } from './components/PricingPackages';
import { RoiCalculator } from './components/RoiCalculator';
import { WorkflowProcess } from './components/WorkflowProcess';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { ProfileModal } from './components/ProfileModal';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import {
  applyFontPairing,
  applyThemeTokens,
  FontPairingId,
  parseThemeFromUrl,
  PORTFOLIO_THEMES,
  syncThemeToUrl,
  ThemeMode,
  ThemePaletteId,
  triggerThemeTransition
} from './data/themes';

const PALETTE_STORAGE_KEY = 'rabia-portfolio-palette-v3';
const MODE_STORAGE_KEY = 'rabia-portfolio-mode-v3';
const FONT_STORAGE_KEY = 'rabia-portfolio-font-v3';
const REDUCED_MOTION_KEY = 'rabia-portfolio-reduced-motion';
const HIGH_CONTRAST_KEY = 'rabia-portfolio-high-contrast';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('Full-Stack Custom Web Development');
  const [selectedBudget, setSelectedBudget] = useState<string>('$500 - $1,500');
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [externalProjectId, setExternalProjectId] = useState<string | null>(null);

  const [palette, setPalette] = useState<ThemePaletteId>(() => {
    const urlTheme = parseThemeFromUrl();
    if (urlTheme.palette) return urlTheme.palette;
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PALETTE_STORAGE_KEY) as ThemePaletteId | null;
      if (saved && PORTFOLIO_THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    }
    return 'violet';
  });

  const [mode, setMode] = useState<ThemeMode>(() => {
    const urlTheme = parseThemeFromUrl();
    if (urlTheme.mode) return urlTheme.mode;
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(MODE_STORAGE_KEY) as ThemeMode | null;
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'light';
  });

  const [fontPairing, setFontPairing] = useState<FontPairingId>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(FONT_STORAGE_KEY) as FontPairingId | null;
      if (saved === 'editorial' || saved === 'modern' || saved === 'mono') {
        return saved;
      }
    }
    return 'editorial';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(REDUCED_MOTION_KEY) === 'true';
    }
    return false;
  });

  const [highContrast, setHighContrast] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(HIGH_CONTRAST_KEY) === 'true';
    }
    return false;
  });

  useEffect(() => {
    applyThemeTokens(palette, mode);
    syncThemeToUrl(palette, mode);
    localStorage.setItem(PALETTE_STORAGE_KEY, palette);
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  }, [palette, mode]);

  useEffect(() => {
    applyFontPairing(fontPairing);
    localStorage.setItem(FONT_STORAGE_KEY, fontPairing);
  }, [fontPairing]);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
    localStorage.setItem(REDUCED_MOTION_KEY, String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.setAttribute('data-high-contrast', String(highContrast));
    localStorage.setItem(HIGH_CONTRAST_KEY, String(highContrast));
  }, [highContrast]);

  // Global Ctrl+K / Cmd+K Command Palette Shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectPalette = useCallback(
    (nextPalette: ThemePaletteId, coords?: { x: number; y: number }) => {
      triggerThemeTransition(() => setPalette(nextPalette), coords, reducedMotion);
    },
    [reducedMotion]
  );

  const handleSelectMode = useCallback(
    (nextMode: ThemeMode, coords?: { x: number; y: number }) => {
      triggerThemeTransition(() => setMode(nextMode), coords, reducedMotion);
    },
    [reducedMotion]
  );

  const handleRandomTheme = useCallback(
    (coords?: { x: number; y: number }) => {
      const candidates = PORTFOLIO_THEMES.filter((t) => t.id !== palette);
      const random = candidates[Math.floor(Math.random() * candidates.length)];
      if (random) {
        triggerThemeTransition(() => setPalette(random.id), coords, reducedMotion);
      }
    },
    [palette, reducedMotion]
  );

  const activeThemeObj = PORTFOLIO_THEMES.find((t) => t.id === palette) || PORTFOLIO_THEMES[0];

  const handleContactClick = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    handleContactClick();
  };

  const handleSelectPackage = (serviceName: string, budget: string) => {
    setSelectedService(serviceName);
    setSelectedBudget(budget);
    handleContactClick();
  };

  const handleOpenProjectFromPalette = (projectId: string) => {
    const elem = document.getElementById('projects');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    setExternalProjectId(projectId);
  };

  return (
    <div className="min-h-screen bg-th-bg text-th-text relative selection:bg-th-accent/25 selection:text-th-accent-soft font-sans font-normal transition-colors duration-300">
      {/* Slim Top Reading Progress Bar */}
      <ScrollProgress />

      {/* Desktop Morphing Cursor */}
      <CustomCursor disabled={reducedMotion} />

      {/* Theme-Aware Ambient Background with Interactive Spotlight */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar
        onContactClick={handleContactClick}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenCommandPalette={() => setCommandOpen(true)}
        currentPalette={palette}
        currentMode={mode}
        currentFont={fontPairing}
        reducedMotion={reducedMotion}
        highContrast={highContrast}
        onSelectPalette={handleSelectPalette}
        onSelectMode={handleSelectMode}
        onSelectFont={setFontPairing}
        onRandomTheme={handleRandomTheme}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onToggleHighContrast={() => setHighContrast((prev) => !prev)}
      />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <Hero
          onContactClick={handleContactClick}
          onOpenProfile={() => setProfileOpen(true)}
          currentPalette={palette}
          currentMode={mode}
          currentFont={fontPairing}
          reducedMotion={reducedMotion}
          highContrast={highContrast}
          onSelectPalette={handleSelectPalette}
          onSelectMode={handleSelectMode}
          onSelectFont={setFontPairing}
          onRandomTheme={handleRandomTheme}
          onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
          onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        />

        <BentoGrid onContactClick={handleContactClick} />

        <ExperienceSection
          onContactClick={handleContactClick}
          onOpenProfile={() => setProfileOpen(true)}
        />

        <ServicesMatrix onSelectService={handleSelectService} />

        <ProjectsShowcase
          externalProjectId={externalProjectId}
          onClearExternalProject={() => setExternalProjectId(null)}
        />

        <InteractiveTerminal onContactClick={handleContactClick} />

        <PricingPackages onSelectPackage={handleSelectPackage} />

        <div id="roi">
          <RoiCalculator onBookCall={handleContactClick} />
        </div>

        <WorkflowProcess />

        <Testimonials />

        <FaqSection />

        <ContactSection
          initialService={selectedService}
          initialBudget={selectedBudget}
          confettiColors={activeThemeObj.confettiColors}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating 24-Theme + Light/Dark Dock (Bottom-Left) */}
      <ThemeSwitcher
        currentPalette={palette}
        currentMode={mode}
        currentFont={fontPairing}
        reducedMotion={reducedMotion}
        highContrast={highContrast}
        onSelectPalette={handleSelectPalette}
        onSelectMode={handleSelectMode}
        onSelectFont={setFontPairing}
        onRandomTheme={handleRandomTheme}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        variant="dock"
      />

      {/* Floating WhatsApp & Back-to-Top Quick Actions (Bottom-Right) */}
      <FloatingActions />

      {/* Printable Executive CV / Profile Modal */}
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />

      {/* Ctrl+K / Cmd+K Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        currentPalette={palette}
        currentMode={mode}
        currentFont={fontPairing}
        reducedMotion={reducedMotion}
        highContrast={highContrast}
        onSelectPalette={handleSelectPalette}
        onSelectMode={handleSelectMode}
        onSelectFont={setFontPairing}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        onRandomTheme={handleRandomTheme}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenProject={handleOpenProjectFromPalette}
      />
    </div>
  );
}

export default App;
