// Mirrors design-system/tokens.json for direct JS import in the renderer.
// (The canonical, language-agnostic source of truth is the JSON file —
// this is just a convenience copy so the renderer doesn't need a fetch.)
export const TOKENS = {
  fontFamily: '-apple-system, "SF Pro Display", "SF Pro Text", system-ui, sans-serif',
  radiusPresets: {
    sharp: { sm: 4, card: 6, sheet: 16 },
    soft: { sm: 8, card: 8, sheet: 20 },
    rounded: { sm: 12, card: 16, sheet: 24 },
    pill: { sm: 100, card: 20, sheet: 28 },
  },
  spacing: [4, 8, 12, 16, 24, 32, 48, 64],
};

export const LIGHT = {
  accent: '#007AFF',
  label: '#000000',
  secondaryLabel: 'rgba(60,60,67,0.6)',
  background: '#FFFFFF',
  secondaryBackground: '#F2F2F7',
  separator: 'rgba(60,60,67,0.29)',
  systemGray6: '#F2F2F7',
  systemGray5: '#E5E5EA',
  systemGray4: '#D1D1D6',
  systemGray: '#8E8E93',
};

export const DARK = {
  accent: '#0A84FF',
  label: '#FFFFFF',
  secondaryLabel: 'rgba(235,235,245,0.6)',
  background: '#1C1C1E',
  secondaryBackground: '#000000',
  separator: 'rgba(84,84,88,0.65)',
  systemGray6: '#1C1C1E',
  systemGray5: '#2C2C2E',
  systemGray4: '#3A3A3C',
  systemGray: '#8E8E93',
};

export const NAMED_COLORS = {
  blue: '#007AFF', red: '#FF3B30', orange: '#FF9500', yellow: '#FFCC00',
  green: '#34C759', teal: '#30B0C7', cyan: '#32ADE6', indigo: '#5856D6',
  purple: '#AF52DE', pink: '#FF2D55', gray: '#8E8E93', black: '#000000', white: '#FFFFFF',
};

export const NAMED_PALETTES = {
  apple: { accent: '#007AFF', mode: 'light', radius: 'soft' },
  linear: { accent: '#5E6AD2', mode: 'dark', radius: 'sharp' },
  notion: { accent: '#000000', mode: 'light', radius: 'sharp' },
  stripe: { accent: '#635BFF', mode: 'light', radius: 'soft' },
  airbnb: { accent: '#FF385C', mode: 'light', radius: 'rounded' },
  spotify: { accent: '#1DB954', mode: 'dark', radius: 'rounded' },
};

export function resolveColor(v) {
  if (!v || typeof v !== 'string') return null;
  const s = v.trim().toLowerCase();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(s)) return s;
  return NAMED_COLORS[s] || null;
}
