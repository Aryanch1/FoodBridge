import { useWindowDimensions } from 'react-native';
/**
 * FoodBridge design tokens.
 * Identity: warm community kitchen table. Warm cream ground #FFF7ED,
 * deep pine green #14532D primary, marigold #F59E0B accent, ink
 * #292524. Display face Plus Jakarta Sans (700/800) via
 * @expo-google-fonts/plus-jakarta-sans, a new family never used by a
 * previous app. Deliberately unlike RenewRadar (cool paper #EEF4FF,
 * cobalt #1D4ED8, Libre Franklin, flat labelled bottom tab bar, file
 * folder cards, radar sweep refresh): FoodBridge uses a community
 * board feed home with a typographic hero and a live count strip, a
 * left master-detail rail on wide screens, a solid pine bottom dock
 * with a round marigold centre action on phones, rounded basket
 * cards at 28px radius, and a basket filling refresh motif.
 */
export const palette = {
  ground: '#FFF7ED', groundDeep: '#FDEBD3',
  paper: '#FFFFFF', surface: '#FFFFFF', surfaceSoft: '#FDEBD3',
  forest: '#14532D', forestDeep: '#0B3D21', forestSoft: '#DCF2E3',
  marigold: '#F59E0B', marigoldDeep: '#B45309', marigoldSoft: '#FEF3C7',
  cream: '#FFF7ED', creamSoft: '#FDEBD3',
  ink: '#292524', inkSoft: '#57534E', inkLight: '#A8A29E',
  ok: '#15803D', okSoft: '#DCF2E3', warn: '#B45309', warnSoft: '#FEF3C7',
  error: '#B91C1C', errorSoft: '#FDE3E3', success: '#15803D', successSoft: '#DCF2E3',
  body: '#44403C', muted: '#E7DDD0', line: 'rgba(20, 83, 45, 0.16)',
  glass: 'rgba(255, 255, 255, 0.78)', glassStrong: 'rgba(255, 255, 255, 0.95)',
  sheet: 'rgba(255, 255, 255, 0.98)', aurora: ['#FFF7ED', '#FDEBD3', '#DCF2E3'] as const,
  teal: '#14532D', tealDeep: '#FFF7ED', tealSoft: '#DCF2E3',
  aqua: '#14532D', aquaDeep: '#0B3D21', aquaSoft: '#DCF2E3',
  mist: '#FDEBD3', mistCard: '#FFFFFF', plum: '#14532D', plumDeep: '#0B3D21', plumSoft: '#DCF2E3',
  peach: '#F59E0B', peachDeep: '#B45309', peachSoft: '#FEF3C7',
} as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radii = { sm: 12, md: 18, card: 28, sheet: 36, pill: 999, input: 22 } as const;
export const font = { display: 'PlusJakartaSans_700Bold', displayHeavy: 'PlusJakartaSans_800ExtraBold', bold: 'PlusJakartaSans_700Bold' } as const;
export const type = {
  display: { fontFamily: font.displayHeavy, fontSize: 36, lineHeight: 42, letterSpacing: 0.2 },
  displayWide: { fontFamily: font.displayHeavy, fontSize: 50, lineHeight: 56, letterSpacing: 0.2 },
  title: { fontFamily: font.display, fontSize: 24, lineHeight: 30, letterSpacing: 0.2 },
  subtitle: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const, letterSpacing: 0.6 },
  label: { fontSize: 11, lineHeight: 14, fontWeight: '700' as const, letterSpacing: 1.1 },
} as const;
export const shadows = {
  card: { shadowColor: '#0B3D21', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.14, shadowRadius: 24, elevation: 6 },
  glow: { shadowColor: '#14532D', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.35, shadowRadius: 18, elevation: 8 },
  float: { shadowColor: '#0B3D21', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 3 },
} as const;
export type Breakpoint = 'compact' | 'medium' | 'wide' | 'desktop';
export interface Responsive { breakpoint: Breakpoint; width: number; contentMaxWidth: number; pad: number; columns: number; twoPane: boolean; display: typeof type.display | typeof type.displayWide; }
export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();
  if (width < 600) return { breakpoint: 'compact', width, contentMaxWidth: width, pad: 18, columns: 1, twoPane: false, display: type.display };
  if (width < 840) return { breakpoint: 'medium', width, contentMaxWidth: 620, pad: 24, columns: 2, twoPane: false, display: type.displayWide };
  if (width < 1280) return { breakpoint: 'wide', width, contentMaxWidth: 980, pad: 30, columns: 2, twoPane: true, display: type.displayWide };
  return { breakpoint: 'desktop', width, contentMaxWidth: 1080, pad: 36, columns: 3, twoPane: true, display: type.displayWide };
}
