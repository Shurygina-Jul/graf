/** Дизайн-токены */
export const theme = {
  /** Розовый фон страницы и области графика */
  bg: '#f2dcdc',
  /** Серая рамка панели */
  border: '#4a4a4a',
  textPrimary: '#2a2a2a',
  textSecondary: '#3a3a3a',
  textMuted: '#6a6a6a',
  tooltipBg: '#f5f4f2',
  tooltipBorder: '#d0cfcc',
  tooltipShadow: '0 8px 24px rgba(0, 0, 0, 0.16), 0 2px 8px rgba(0, 0, 0, 0.08)',
  crosshair: 'rgba(80, 80, 80, 0.25)',
  series: {
    cost: '#F9E88A',
    roi: '#3A8F5C',
    conversions: '#7B2FD4',
    cpa: '#4A7FD4',
  },
} as const;

export const TOOLTIP_ORDER = ['cost', 'cpa', 'roi', 'conversions'] as const;
export const SIDEBAR_ORDER = ['roi', 'cost', 'cpa', 'conversions'] as const;

export const SERIES_LABELS: Record<string, string> = {
  cost: 'Cost',
  cpa: 'CPA',
  roi: 'ROI',
  conversions: 'Con',
};
