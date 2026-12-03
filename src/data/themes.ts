export type ThemePaletteId =
  | 'violet'
  | 'ocean'
  | 'amber'
  | 'emerald'
  | 'swiss'
  | 'rose'
  | 'nordic'
  | 'crimson'
  | 'cyberlime'
  | 'indigo'
  | 'sunset'
  | 'sage'
  | 'plum'
  | 'copper'
  | 'arctic'
  | 'champagne'
  | 'sakura'
  | 'mono'
  | 'aurora'
  | 'solaris'
  | 'cobalt'
  | 'lavender'
  | 'espresso'
  | 'synth';

export type ThemeMode = 'light' | 'dark';
export type FontPairingId = 'editorial' | 'modern' | 'mono';

export interface FontPairingOption {
  id: FontPairingId;
  name: string;
  description: string;
  sansStack: string;
  displayStack: string;
  editorialStyle: 'italic' | 'normal';
}

export const FONT_PAIRINGS: FontPairingOption[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Fraunces Display + DM Sans',
    sansStack: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    displayStack: "'Fraunces', Georgia, serif",
    editorialStyle: 'italic',
  },
  {
    id: 'modern',
    name: 'Geometric',
    description: 'Clean Modern Sans-Serif',
    sansStack: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    displayStack: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    editorialStyle: 'normal',
  },
  {
    id: 'mono',
    name: 'Tech Mono',
    description: 'JetBrains Mono + DM Sans',
    sansStack: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    displayStack: "'JetBrains Mono', ui-monospace, monospace",
    editorialStyle: 'normal',
  },
];

export function applyFontPairing(fontId: FontPairingId): void {
  const pairing = FONT_PAIRINGS.find((f) => f.id === fontId) || FONT_PAIRINGS[0];
  const root = document.documentElement;
  root.style.setProperty('--th-font-sans', pairing.sansStack);
  root.style.setProperty('--th-font-display', pairing.displayStack);
  root.style.setProperty('--th-font-editorial-style', pairing.editorialStyle);
}

export function parseThemeFromUrl(): { palette?: ThemePaletteId; mode?: ThemeMode } {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('theme');
  if (!raw) return {};
  const [p, m] = raw.split('-') as [ThemePaletteId, ThemeMode];
  const validPalette = PORTFOLIO_THEMES.some((t) => t.id === p) ? p : undefined;
  const validMode = m === 'light' || m === 'dark' ? m : undefined;
  return { palette: validPalette, mode: validMode };
}

export function syncThemeToUrl(palette: ThemePaletteId, mode: ThemeMode): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.set('theme', `${palette}-${mode}`);
  window.history.replaceState({}, '', url.toString());
}

export function triggerThemeTransition(
  updateFn: () => void,
  coords?: { x: number; y: number },
  reducedMotion?: boolean
): void {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (reducedMotion || !doc.startViewTransition) {
    updateFn();
    return;
  }

  const x = coords?.x ?? window.innerWidth / 2;
  const y = coords?.y ?? 40;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = doc.startViewTransition(() => {
    updateFn();
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 520,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      // Graceful fallback if animation is interrupted
    });
}

export interface ThemeVariantTokens {
  bg: string;
  section: string;
  surface: string;
  inset: string;
  elevated: string;
  border: string;
  text: string;
  muted: string;
  subtle: string;
  accent: string;
  accentHover: string;
  accentFg: string;
  accentSoft: string;
  secondary: string;
  positive: string;
  shadow: string;
  shadowAlpha: string;
  grad1: string;
  grad2: string;
  grad3: string;
}

export interface ThemePalette {
  id: ThemePaletteId;
  name: string;
  shortName: string;
  category: 'Studio' | 'Tech' | 'Luxury' | 'Vibrant' | 'Minimal';
  description: string;
  light: ThemeVariantTokens;
  dark: ThemeVariantTokens;
  confettiColors: string[];
}

function hexToRgbTuple(hex: string): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r} ${g} ${b}`;
}

interface PresetSeed {
  id: ThemePaletteId;
  name: string;
  shortName: string;
  category: ThemePalette['category'];
  description: string;
  lightBg: string;
  lightSection: string;
  lightInset: string;
  lightBorder: string;
  lightText: string;
  lightMuted: string;
  lightAccent: string;
  lightAccentHover: string;
  lightAccentFg?: string;
  lightSecondary: string;
  darkBg: string;
  darkSection: string;
  darkSurface: string;
  darkInset: string;
  darkElevated: string;
  darkBorder: string;
  darkText: string;
  darkMuted: string;
  darkAccent: string;
  darkAccentHover: string;
  darkAccentFg?: string;
  darkAccentSoft: string;
  darkSecondary: string;
}

function buildTheme(s: PresetSeed): ThemePalette {
  return {
    id: s.id,
    name: s.name,
    shortName: s.shortName,
    category: s.category,
    description: s.description,
    light: {
      bg: s.lightBg,
      section: s.lightSection,
      surface: '#FFFFFF',
      inset: s.lightInset,
      elevated: s.lightSection,
      border: s.lightBorder,
      text: s.lightText,
      muted: s.lightMuted,
      subtle: '#64748B',
      accent: s.lightAccent,
      accentHover: s.lightAccentHover,
      accentFg: s.lightAccentFg || '#FFFFFF',
      accentSoft: s.lightAccentHover,
      secondary: s.lightSecondary,
      positive: '#059669',
      shadow: '#0F172A',
      shadowAlpha: '0.08',
      grad1: s.lightAccentHover,
      grad2: s.lightAccent,
      grad3: s.lightSecondary,
    },
    dark: {
      bg: s.darkBg,
      section: s.darkSection,
      surface: s.darkSurface,
      inset: s.darkInset,
      elevated: s.darkElevated,
      border: s.darkBorder,
      text: s.darkText,
      muted: s.darkMuted,
      subtle: '#64748B',
      accent: s.darkAccent,
      accentHover: s.darkAccentHover,
      accentFg: s.darkAccentFg || '#FFFFFF',
      accentSoft: s.darkAccentSoft,
      secondary: s.darkSecondary,
      positive: '#34D399',
      shadow: '#000000',
      shadowAlpha: '0.38',
      grad1: s.darkAccentSoft,
      grad2: s.darkAccent,
      grad3: s.darkSecondary,
    },
    confettiColors: [s.lightAccent, s.darkAccentSoft, s.lightSecondary, '#10B981'],
  };
}

export const PORTFOLIO_THEMES: ThemePalette[] = [
  buildTheme({
    id: 'violet',
    name: 'Violet Studio',
    shortName: 'Violet',
    category: 'Studio',
    description: 'Electric violet & cyan — modern AI & SaaS aesthetic.',
    lightBg: '#F6F4FF', lightSection: '#EDE9FE', lightInset: '#F5F3FF', lightBorder: '#DDD6FE',
    lightText: '#111827', lightMuted: '#475569',
    lightAccent: '#7C3AED', lightAccentHover: '#6D28D9', lightSecondary: '#0891B2',
    darkBg: '#0B0F19', darkSection: '#101522', darkSurface: '#161B26', darkInset: '#0F1420', darkElevated: '#1E2534', darkBorder: '#262F42',
    darkText: '#F8FAFC', darkMuted: '#94A3B8',
    darkAccent: '#8B5CF6', darkAccentHover: '#7C3AED', darkAccentSoft: '#C4B5FD', darkSecondary: '#06B6D4',
  }),
  buildTheme({
    id: 'ocean',
    name: 'Oceanic Mint',
    shortName: 'Ocean',
    category: 'Tech',
    description: 'Teal & terminal mint — crisp engineering precision.',
    lightBg: '#F1FBF9', lightSection: '#E2F7F3', lightInset: '#EDFAF7', lightBorder: '#C0E8E1',
    lightText: '#0C1F26', lightMuted: '#3F5C66',
    lightAccent: '#0D9488', lightAccentHover: '#0F766E', lightSecondary: '#0284C7',
    darkBg: '#0A192F', darkSection: '#0D1F3A', darkSurface: '#112240', darkInset: '#0C1B33', darkElevated: '#1A3154', darkBorder: '#233E66',
    darkText: '#E6F1FF', darkMuted: '#94A3C4',
    darkAccent: '#0D9488', darkAccentHover: '#0F766E', darkAccentSoft: '#64FFDA', darkSecondary: '#38BDF8',
  }),
  buildTheme({
    id: 'amber',
    name: 'Amber Gold',
    shortName: 'Amber',
    category: 'Luxury',
    description: 'Warm amber & coral — executive consulting aura.',
    lightBg: '#FDF8F2', lightSection: '#F9EFE1', lightInset: '#FCF4EA', lightBorder: '#ECDAC2',
    lightText: '#1C1917', lightMuted: '#57534E',
    lightAccent: '#D97706', lightAccentHover: '#B45309', lightSecondary: '#E11D48',
    darkBg: '#0F172A', darkSection: '#162036', darkSurface: '#1E293B', darkInset: '#131C31', darkElevated: '#293548', darkBorder: '#334155',
    darkText: '#F1F5F9', darkMuted: '#94A3B8',
    darkAccent: '#D97706', darkAccentHover: '#B45309', darkAccentSoft: '#FBBF24', darkSecondary: '#FB923C',
  }),
  buildTheme({
    id: 'emerald',
    name: 'Emerald Growth',
    shortName: 'Emerald',
    category: 'Tech',
    description: 'Fresh emerald & mint — high-ROAS growth identity.',
    lightBg: '#F2FBF5', lightSection: '#E2F7EA', lightInset: '#EDFAF2', lightBorder: '#C0E8D0',
    lightText: '#0F2318', lightMuted: '#405F4D',
    lightAccent: '#059669', lightAccentHover: '#047857', lightSecondary: '#0D9488',
    darkBg: '#12141A', darkSection: '#181B24', darkSurface: '#1F2430', darkInset: '#161922', darkElevated: '#292F3F', darkBorder: '#30384A',
    darkText: '#E2E8F0', darkMuted: '#94A3B8',
    darkAccent: '#10B981', darkAccentHover: '#059669', darkAccentSoft: '#00FFC2', darkSecondary: '#34D399',
  }),
  buildTheme({
    id: 'swiss',
    name: 'Swiss Royal',
    shortName: 'Swiss',
    category: 'Minimal',
    description: 'Yves Klein blue & orange — high-contrast editorial.',
    lightBg: '#F9F8F6', lightSection: '#F1EFEA', lightInset: '#F4F2EE', lightBorder: '#DDD9D0',
    lightText: '#111827', lightMuted: '#4B5563',
    lightAccent: '#0047FF', lightAccentHover: '#0038CC', lightSecondary: '#FF4D00',
    darkBg: '#090D16', darkSection: '#0E1422', darkSurface: '#131A2B', darkInset: '#0C121F', darkElevated: '#1C263E', darkBorder: '#263352',
    darkText: '#F8FAFC', darkMuted: '#94A3B8',
    darkAccent: '#3B82F6', darkAccentHover: '#2563EB', darkAccentSoft: '#60A5FA', darkSecondary: '#FB7185',
  }),
  buildTheme({
    id: 'rose',
    name: 'Rose Quartz',
    shortName: 'Rose',
    category: 'Vibrant',
    description: 'Velvet rose & plum — boutique creative studio.',
    lightBg: '#FFF5F7', lightSection: '#FFE4EA', lightInset: '#FFF0F3', lightBorder: '#FECDD3',
    lightText: '#1F1218', lightMuted: '#6B4C57',
    lightAccent: '#E11D48', lightAccentHover: '#BE123C', lightSecondary: '#9333EA',
    darkBg: '#180B12', darkSection: '#211019', darkSurface: '#291520', darkInset: '#1E0E17', darkElevated: '#361D2B', darkBorder: '#472638',
    darkText: '#FFF1F2', darkMuted: '#FDA4AF',
    darkAccent: '#F43F5E', darkAccentHover: '#E11D48', darkAccentSoft: '#FDA4AF', darkSecondary: '#C084FC',
  }),
  buildTheme({
    id: 'nordic',
    name: 'Nordic Frost',
    shortName: 'Nordic',
    category: 'Minimal',
    description: 'Crisp glacier sky & cool slate minimalism.',
    lightBg: '#F4F8FB', lightSection: '#E6F0F8', lightInset: '#EFF5FA', lightBorder: '#CBDCEB',
    lightText: '#0F172A', lightMuted: '#475569',
    lightAccent: '#0284C7', lightAccentHover: '#0369A1', lightSecondary: '#4F46E5',
    darkBg: '#0C141F', darkSection: '#111C2B', darkSurface: '#162336', darkInset: '#101A28', darkElevated: '#1E2F47', darkBorder: '#293E5C',
    darkText: '#F0F9FF', darkMuted: '#94A3B8',
    darkAccent: '#0EA5E9', darkAccentHover: '#0284C7', darkAccentSoft: '#7DD3FC', darkSecondary: '#818CF8',
  }),
  buildTheme({
    id: 'crimson',
    name: 'Crimson Ruby',
    shortName: 'Crimson',
    category: 'Vibrant',
    description: 'Bold ruby red & warm amber energy.',
    lightBg: '#FEF5F5', lightSection: '#FEE2E2', lightInset: '#FEF2F2', lightBorder: '#FECACA',
    lightText: '#1F1010', lightMuted: '#664747',
    lightAccent: '#DC2626', lightAccentHover: '#B91C1C', lightSecondary: '#D97706',
    darkBg: '#160B0D', darkSection: '#1E1012', darkSurface: '#271518', darkInset: '#1B0E10', darkElevated: '#351D21', darkBorder: '#47272C',
    darkText: '#FEF2F2', darkMuted: '#CBD5E1',
    darkAccent: '#EF4444', darkAccentHover: '#DC2626', darkAccentSoft: '#FCA5A5', darkSecondary: '#FBBF24',
  }),
  buildTheme({
    id: 'cyberlime',
    name: 'Cyber Lime',
    shortName: 'Lime',
    category: 'Tech',
    description: 'High-voltage lime & emerald for bold tech brands.',
    lightBg: '#F7FBE9', lightSection: '#ECF7CE', lightInset: '#F3FAD9', lightBorder: '#D6EB9E',
    lightText: '#141F08', lightMuted: '#495C2F',
    lightAccent: '#65A30D', lightAccentHover: '#4D7C0F', lightSecondary: '#0D9488',
    darkBg: '#0C110B', darkSection: '#121910', darkSurface: '#182115', darkInset: '#10160E', darkElevated: '#222E1E', darkBorder: '#2D3D28',
    darkText: '#F7FEE7', darkMuted: '#A3B88C',
    darkAccent: '#84CC16', darkAccentHover: '#65A30D', darkAccentFg: '#0C110B', darkAccentSoft: '#BEF264', darkSecondary: '#2DD4BF',
  }),
  buildTheme({
    id: 'indigo',
    name: 'Indigo Velvet',
    shortName: 'Indigo',
    category: 'Studio',
    description: 'Deep twilight indigo & electric sky accents.',
    lightBg: '#F4F5FF', lightSection: '#E5E7FF', lightInset: '#EEF0FF', lightBorder: '#C7CEFA',
    lightText: '#11142B', lightMuted: '#474D70',
    lightAccent: '#4F46E5', lightAccentHover: '#4338CA', lightSecondary: '#06B6D4',
    darkBg: '#090B1A', darkSection: '#0F1228', darkSurface: '#151936', darkInset: '#0D1024', darkElevated: '#1F254C', darkBorder: '#2A3264',
    darkText: '#EEF2FF', darkMuted: '#A5B4FC',
    darkAccent: '#6366F1', darkAccentHover: '#4F46E5', darkAccentSoft: '#A5B4FC', darkSecondary: '#38BDF8',
  }),
  buildTheme({
    id: 'sunset',
    name: 'Sunset Coral',
    shortName: 'Sunset',
    category: 'Vibrant',
    description: 'Tangerine coral & magenta — conversion-focused warmth.',
    lightBg: '#FFF6F2', lightSection: '#FFE8DE', lightInset: '#FFF1EB', lightBorder: '#FCD5C5',
    lightText: '#23130E', lightMuted: '#6B4E44',
    lightAccent: '#EA580C', lightAccentHover: '#C2410C', lightSecondary: '#DB2777',
    darkBg: '#170E0D', darkSection: '#201312', darkSurface: '#291917', darkInset: '#1C1110', darkElevated: '#382320', darkBorder: '#4B2F2B',
    darkText: '#FFF7ED', darkMuted: '#FDBA74',
    darkAccent: '#F97316', darkAccentHover: '#EA580C', darkAccentSoft: '#FDBA74', darkSecondary: '#F472B6',
  }),
  buildTheme({
    id: 'sage',
    name: 'Sage Botanical',
    shortName: 'Sage',
    category: 'Minimal',
    description: 'Calm olive sage & organic forest balance.',
    lightBg: '#F6F8F4', lightSection: '#EAEFE6', lightInset: '#F0F4EC', lightBorder: '#D4DFCD',
    lightText: '#1A2418', lightMuted: '#51614D',
    lightAccent: '#4D7C0F', lightAccentHover: '#3F6212', lightSecondary: '#0F766E',
    darkBg: '#101410', darkSection: '#161C16', darkSurface: '#1D251D', darkInset: '#141914', darkElevated: '#273227', darkBorder: '#344234',
    darkText: '#ECFDF5', darkMuted: '#9CAFA0',
    darkAccent: '#65A30D', darkAccentHover: '#4D7C0F', darkAccentSoft: '#A3E635', darkSecondary: '#2DD4BF',
  }),
  buildTheme({
    id: 'plum',
    name: 'Midnight Plum',
    shortName: 'Plum',
    category: 'Luxury',
    description: 'Rich mulberry plum & soft orchid glow.',
    lightBg: '#FAF5FF', lightSection: '#F1E4FF', lightInset: '#F6EEFF', lightBorder: '#E3C8FF',
    lightText: '#1F1029', lightMuted: '#5F4570',
    lightAccent: '#9333EA', lightAccentHover: '#7E22CE', lightSecondary: '#EC4899',
    darkBg: '#140B1C', darkSection: '#1C1028', darkSurface: '#241533', darkInset: '#180E22', darkElevated: '#311D45', darkBorder: '#42285C',
    darkText: '#FAF5FF', darkMuted: '#D8B4FE',
    darkAccent: '#A855F7', darkAccentHover: '#9333EA', darkAccentSoft: '#D8B4FE', darkSecondary: '#F472B6',
  }),
  buildTheme({
    id: 'copper',
    name: 'Copper Bronze',
    shortName: 'Copper',
    category: 'Luxury',
    description: 'Architectural terracotta copper & warm sand.',
    lightBg: '#FBF7F4', lightSection: '#F5EAE2', lightInset: '#F8F1EC', lightBorder: '#E7D5C7',
    lightText: '#231812', lightMuted: '#6A5346',
    lightAccent: '#C2410C', lightAccentHover: '#9A3412', lightSecondary: '#B45309',
    darkBg: '#17110E', darkSection: '#201814', darkSurface: '#291F1A', darkInset: '#1C1512', darkElevated: '#382B24', darkBorder: '#4A3930',
    darkText: '#FAF5F0', darkMuted: '#D6BBAE',
    darkAccent: '#EA580C', darkAccentHover: '#C2410C', darkAccentSoft: '#FDBA74', darkSecondary: '#F59E0B',
  }),
  buildTheme({
    id: 'arctic',
    name: 'Arctic Cyan',
    shortName: 'Arctic',
    category: 'Tech',
    description: 'Electric cyan & deep marine contrast.',
    lightBg: '#F0FBFE', lightSection: '#DFF4FC', lightInset: '#E9F8FD', lightBorder: '#BAE6F5',
    lightText: '#08202B', lightMuted: '#3B6475',
    lightAccent: '#0891B2', lightAccentHover: '#0E7490', lightSecondary: '#2563EB',
    darkBg: '#07151C', darkSection: '#0B1E28', darkSurface: '#102936', darkInset: '#091A23', darkElevated: '#17384A', darkBorder: '#214C63',
    darkText: '#ECFEFF', darkMuted: '#99D6E8',
    darkAccent: '#06B6D4', darkAccentHover: '#0891B2', darkAccentFg: '#07151C', darkAccentSoft: '#67E8F9', darkSecondary: '#60A5FA',
  }),
  buildTheme({
    id: 'champagne',
    name: 'Champagne Luxe',
    shortName: 'Luxe',
    category: 'Luxury',
    description: 'Editorial champagne gold & refined charcoal.',
    lightBg: '#FAF8F3', lightSection: '#F2EDE2', lightInset: '#F6F3EB', lightBorder: '#E3DBC8',
    lightText: '#1C1915', lightMuted: '#615A4E',
    lightAccent: '#A16207', lightAccentHover: '#854D0E', lightSecondary: '#0F766E',
    darkBg: '#12110E', darkSection: '#1A1814', darkSurface: '#23201B', darkInset: '#161411', darkElevated: '#302C25', darkBorder: '#403B31',
    darkText: '#FEFCE8', darkMuted: '#C7BFA8',
    darkAccent: '#CA8A04', darkAccentHover: '#A16207', darkAccentSoft: '#FDE047', darkSecondary: '#2DD4BF',
  }),
  buildTheme({
    id: 'sakura',
    name: 'Sakura Blossom',
    shortName: 'Sakura',
    category: 'Vibrant',
    description: 'Soft cherry blossom pink & vibrant coral.',
    lightBg: '#FFF5F9', lightSection: '#FCE7F3', lightInset: '#FDF2F8', lightBorder: '#FBCFE8',
    lightText: '#24101B', lightMuted: '#70485C',
    lightAccent: '#DB2777', lightAccentHover: '#BE185D', lightSecondary: '#7C3AED',
    darkBg: '#170B13', darkSection: '#20101B', darkSurface: '#291523', darkInset: '#1C0E18', darkElevated: '#381D30', darkBorder: '#4A263F',
    darkText: '#FDF2F8', darkMuted: '#F9A8D4',
    darkAccent: '#EC4899', darkAccentHover: '#DB2777', darkAccentSoft: '#F9A8D4', darkSecondary: '#A78BFA',
  }),
  buildTheme({
    id: 'mono',
    name: 'Graphite Mono',
    shortName: 'Mono',
    category: 'Minimal',
    description: 'Pure architectural monochrome — timeless & clean.',
    lightBg: '#F8F8F8', lightSection: '#EFEFEF', lightInset: '#F3F3F3', lightBorder: '#DCDCDC',
    lightText: '#111111', lightMuted: '#525252',
    lightAccent: '#18181B', lightAccentHover: '#27272A', lightSecondary: '#52525B',
    darkBg: '#0A0A0B', darkSection: '#111113', darkSurface: '#18181B', darkInset: '#101012', darkElevated: '#27272A', darkBorder: '#2E2E33',
    darkText: '#FAFAFA', darkMuted: '#A1A1AA',
    darkAccent: '#F4F4F5', darkAccentHover: '#E4E4E7', darkAccentFg: '#09090B', darkAccentSoft: '#E4E4E7', darkSecondary: '#A1A1AA',
  }),
  buildTheme({
    id: 'aurora',
    name: 'Aurora Borealis',
    shortName: 'Aurora',
    category: 'Studio',
    description: 'Northern lights emerald, teal & cosmic violet.',
    lightBg: '#F1FBF8', lightSection: '#E1F7F1', lightInset: '#EBF9F5', lightBorder: '#BBEAE0',
    lightText: '#0C211D', lightMuted: '#3E635B',
    lightAccent: '#0D9488', lightAccentHover: '#0F766E', lightSecondary: '#7C3AED',
    darkBg: '#081418', darkSection: '#0C1D22', darkSurface: '#11272E', darkInset: '#0A191E', darkElevated: '#183740', darkBorder: '#214A56',
    darkText: '#ECFDF5', darkMuted: '#88C0BA',
    darkAccent: '#14B8A6', darkAccentHover: '#0D9488', darkAccentFg: '#081418', darkAccentSoft: '#5EEAD4', darkSecondary: '#A78BFA',
  }),
  buildTheme({
    id: 'solaris',
    name: 'Solaris Gold',
    shortName: 'Solaris',
    category: 'Vibrant',
    description: 'Radiant marigold sun & deep slate precision.',
    lightBg: '#FEFCE8', lightSection: '#FEF5C7', lightInset: '#FEF9DB', lightBorder: '#FDE68A',
    lightText: '#1F1B0A', lightMuted: '#635A2C',
    lightAccent: '#CA8A04', lightAccentHover: '#A16207', lightSecondary: '#EA580C',
    darkBg: '#12110B', darkSection: '#1A1810', darkSurface: '#242116', darkInset: '#17150E', darkElevated: '#332F20', darkBorder: '#443E2A',
    darkText: '#FEFCE8', darkMuted: '#D6CE9A',
    darkAccent: '#EAB308', darkAccentHover: '#CA8A04', darkAccentFg: '#12110B', darkAccentSoft: '#FDE047', darkSecondary: '#FB923C',
  }),
  buildTheme({
    id: 'cobalt',
    name: 'Cobalt Neon',
    shortName: 'Cobalt',
    category: 'Tech',
    description: 'High-impact electric cobalt & bright sky.',
    lightBg: '#F2F6FF', lightSection: '#E2EBFF', lightInset: '#EBF1FF', lightBorder: '#C5D6FC',
    lightText: '#0C1630', lightMuted: '#425582',
    lightAccent: '#2563EB', lightAccentHover: '#1D4ED8', lightSecondary: '#06B6D4',
    darkBg: '#080E1F', darkSection: '#0D162E', darkSurface: '#121E3D', darkInset: '#0B1328', darkElevated: '#1A2B57', darkBorder: '#243A73',
    darkText: '#EFF6FF', darkMuted: '#93C5FD',
    darkAccent: '#3B82F6', darkAccentHover: '#2563EB', darkAccentSoft: '#93C5FD', darkSecondary: '#22D3EE',
  }),
  buildTheme({
    id: 'lavender',
    name: 'Lavender Mist',
    shortName: 'Lavender',
    category: 'Minimal',
    description: 'Soft periwinkle & calm lilac product studio.',
    lightBg: '#F8F7FF', lightSection: '#EFECFE', lightInset: '#F3F1FE', lightBorder: '#DFD8FC',
    lightText: '#19152E', lightMuted: '#58507A',
    lightAccent: '#6D28D9', lightAccentHover: '#5B21B6', lightSecondary: '#EC4899',
    darkBg: '#110E1F', darkSection: '#18142B', darkSurface: '#201B38', darkInset: '#151226', darkElevated: '#2C254D', darkBorder: '#3A3163',
    darkText: '#F5F3FF', darkMuted: '#C4B5FD',
    darkAccent: '#8B5CF6', darkAccentHover: '#7C3AED', darkAccentSoft: '#DDD6FE', darkSecondary: '#F472B6',
  }),
  buildTheme({
    id: 'espresso',
    name: 'Espresso Roast',
    shortName: 'Espresso',
    category: 'Luxury',
    description: 'Warm latte parchment & roasted mocha elegance.',
    lightBg: '#FAF6F2', lightSection: '#F0E8E0', lightInset: '#F5EFE9', lightBorder: '#DFD2C5',
    lightText: '#241914', lightMuted: '#69564B',
    lightAccent: '#78350F', lightAccentHover: '#5E290C', lightSecondary: '#D97706',
    darkBg: '#140F0C', darkSection: '#1C1511', darkSurface: '#251C17', darkInset: '#19130F', darkElevated: '#332720', darkBorder: '#45352C',
    darkText: '#FAF5F0', darkMuted: '#CBB8AC',
    darkAccent: '#D97706', darkAccentHover: '#B45309', darkAccentSoft: '#FCD34D', darkSecondary: '#FB923C',
  }),
  buildTheme({
    id: 'synth',
    name: 'Neon Synth',
    shortName: 'Synth',
    category: 'Vibrant',
    description: 'Fuchsia magenta & electric cyan creative edge.',
    lightBg: '#FDF4FF', lightSection: '#F8E4FF', lightInset: '#FBEFFF', lightBorder: '#F0C7FE',
    lightText: '#210C29', lightMuted: '#684475',
    lightAccent: '#C026D3', lightAccentHover: '#A21CAF', lightSecondary: '#0284C7',
    darkBg: '#12081A', darkSection: '#1A0D26', darkSurface: '#231233', darkInset: '#160B21', darkElevated: '#301945', darkBorder: '#42235E',
    darkText: '#FDF4FF', darkMuted: '#E879F9',
    darkAccent: '#D946EF', darkAccentHover: '#C026D3', darkAccentSoft: '#F0ABFC', darkSecondary: '#22D3EE',
  }),
];

export function applyThemeTokens(paletteId: ThemePaletteId, mode: ThemeMode): void {
  const palette = PORTFOLIO_THEMES.find((p) => p.id === paletteId) || PORTFOLIO_THEMES[0];
  const tokens = mode === 'light' ? palette.light : palette.dark;
  const root = document.documentElement;

  root.setAttribute('data-theme', `${palette.id}-${mode}`);
  root.style.colorScheme = mode;
  if (mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  root.style.setProperty('--th-bg', hexToRgbTuple(tokens.bg));
  root.style.setProperty('--th-section', hexToRgbTuple(tokens.section));
  root.style.setProperty('--th-surface', hexToRgbTuple(tokens.surface));
  root.style.setProperty('--th-inset', hexToRgbTuple(tokens.inset));
  root.style.setProperty('--th-elevated', hexToRgbTuple(tokens.elevated));
  root.style.setProperty('--th-border', hexToRgbTuple(tokens.border));
  root.style.setProperty('--th-text', hexToRgbTuple(tokens.text));
  root.style.setProperty('--th-muted', hexToRgbTuple(tokens.muted));
  root.style.setProperty('--th-subtle', hexToRgbTuple(tokens.subtle));
  root.style.setProperty('--th-accent', hexToRgbTuple(tokens.accent));
  root.style.setProperty('--th-accent-hover', hexToRgbTuple(tokens.accentHover));
  root.style.setProperty('--th-accent-fg', hexToRgbTuple(tokens.accentFg));
  root.style.setProperty('--th-accent-soft', hexToRgbTuple(tokens.accentSoft));
  root.style.setProperty('--th-secondary', hexToRgbTuple(tokens.secondary));
  root.style.setProperty('--th-positive', hexToRgbTuple(tokens.positive));
  root.style.setProperty('--th-shadow', hexToRgbTuple(tokens.shadow));
  root.style.setProperty('--th-shadow-alpha', tokens.shadowAlpha);
  root.style.setProperty('--th-grad-1', tokens.grad1);
  root.style.setProperty('--th-grad-2', tokens.grad2);
  root.style.setProperty('--th-grad-3', tokens.grad3);
  root.style.setProperty('--th-grad-coral-1', tokens.grad2);
  root.style.setProperty('--th-grad-coral-2', tokens.grad3);
  root.style.setProperty('--th-grad-coral-3', tokens.grad1);
  root.style.setProperty('--th-grad-em-1', tokens.positive);
  root.style.setProperty('--th-grad-em-2', tokens.grad3);
  root.style.setProperty('--th-grad-em-3', tokens.grad1);
}
