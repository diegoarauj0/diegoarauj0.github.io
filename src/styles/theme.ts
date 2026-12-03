export const theme = {
  colors: {
    background: '#0d0f0e',
    backgroundElevated: '#151917',
    backgroundSurface: '#1b201d',
    backgroundHover: '#232a26',
    border: '#354039',
    borderStrong: '#6ee787',
    textPrimary: '#eceadf',
    textSecondary: '#9ca89e',
    textMuted: '#68736a',
    accentPrimary: '#6ee787',
    accentPrimaryDark: '#163822',
    accentSecondary: '#f5b841',
    accentSecondaryDark: '#382a10',
    shadow: '#040504',
  },
  fonts: {
    mono: "'DepartureMono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.25rem',
    xl: '1.5rem',
    xxl: '2.25rem',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2.5rem',
    xxl: '4rem',
  },
  layout: {
    maxWidth: '1040px',
  },
} as const;

export type ThemeType = typeof theme;
