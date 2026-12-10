/**
 * ExitBoss AI - High-end Brand Tokens and Design System
 * Inspired by the master documentation:
 * Deep space navy foundation, cyber cyan & purple glow, gold crown accents,
 * Ethiopian heritage tricolor subtly integrated, premium glassmorphism.
 */

export const THEME = {
  colors: {
    // Backgrounds
    background: '#070B19',
    backgroundSecondary: '#0E162F',
    backgroundElevated: '#142042',
    backgroundGlass: 'rgba(20, 32, 66, 0.75)',
    backgroundGlassLight: 'rgba(255, 255, 255, 0.08)',
    backgroundCard: '#101B38',
    
    // Core Brand Accents
    primary: '#00D2FF',        // Electric Cyan AI
    primaryDark: '#0072FF',    // Vivid Sapphire
    accentPurple: '#8A2BE2',   // Mystical AI Purple
    accentMagenta: '#D946EF',  // Neon Fuchsia
    gold: '#FFD700',           // Royal Crown Gold
    goldDark: '#D4AF37',       // Metallic Gold
    goldGlow: 'rgba(255, 215, 0, 0.35)',

    // Ethiopian Heritage Accent Palette (Subtle accents)
    heritageGreen: '#009B4D',
    heritageYellow: '#FED100',
    heritageRed: '#EE2726',
    
    // Functional & Status
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',

    // Text & Surfaces
    textPrimary: '#FFFFFF',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: 'rgba(255, 255, 255, 0.12)',
    borderGlow: 'rgba(0, 210, 255, 0.4)',
    borderGold: 'rgba(255, 215, 0, 0.45)',

    // Gradients (tuples for expo-linear-gradient)
    gradientPrimary: ['#00D2FF', '#0072FF'] as const,
    gradientPurple: ['#D946EF', '#8A2BE2'] as const,
    gradientGold: ['#FFE259', '#FFA751'] as const,
    gradientDark: ['#070B19', '#0E162F', '#142042'] as const,
    gradientCard: ['rgba(25, 38, 76, 0.85)', 'rgba(14, 22, 47, 0.95)'] as const,
    gradientHeritage: ['#009B4D', '#FED100', '#EE2726'] as const,
    gradientNeonHeader: ['#00D2FF', '#8A2BE2', '#FFD700'] as const,
  },
  typography: {
    fontSizes: {
      xs: 11,
      sm: 13,
      base: 15,
      lg: 17,
      xl: 20,
      xxl: 24,
      title: 28,
      hero: 34,
    },
    lineHeights: {
      tight: 1.15,
      normal: 1.35,
      relaxed: 1.5,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    hero: 32,
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
    xl: 28,
    full: 9999,
  },
  shadows: {
    glowCyan: {
      shadowColor: '#00D2FF',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
      elevation: 6,
    },
    glowGold: {
      shadowColor: '#FFD700',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 7,
    },
    subtle: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 4,
    },
  },
};
