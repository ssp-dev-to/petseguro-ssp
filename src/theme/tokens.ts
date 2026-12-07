// Design tokens em tempo de execução (portados de src/app/shared.tsx do protótipo).

export const PS = {
  blue: '#0066CC',
  blueDk: '#003D7A',
  blueLt: '#E8F0FB',
  green: '#00A651',
  greenLt: '#DCFCE7',
  red: '#DC2626',
  redLt: '#FEF2F2',
  orange: '#F97316',
  orLt: '#FFF7ED',
  purple: '#7C3AED',
  purpLt: '#F5F3FF',
  gray50: '#F8FAFC',
  gray100: '#F1F5F9',
  gray200: '#E2E8F0',
  gray400: '#94A3B8',
  gray500: '#64748B',
  gray700: '#334155',
  gray900: '#0F172A',
} as const;

/** Famílias registradas no Android (res/font/*.xml + MainApplication.kt). */
export const FONT = {
  body: 'Inter',
  display: 'Jakarta',
} as const;

/** Cores semânticas (tailwind.config.js) para uso em props que não aceitam className. */
export const COLORS = {
  background: '#FFFFFF',
  foreground: '#111827',
  primary: '#0066CC',
  secondary: '#00A651',
  danger: '#DC2626',
  warning: '#F97316',
  muted: '#F3F4F6',
  mutedForeground: '#4B5563',
  border: '#E5E7EB',
  inputBackground: '#F9FAFB',
} as const;
