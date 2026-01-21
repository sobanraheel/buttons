
export enum ButtonVariant {
  CLASSIC = 'classic',
  OUTLINE = 'outline',
  NEON = 'neon',
  GLASS = 'glass',
  GRADIENT = 'gradient',
  NEUMORPHIC = 'neumorphic',
  THREE_D = '3d',
  CYBERPUNK = 'cyberpunk',
  RETRO = 'retro',
  FAB = 'fab',
  ICON_SLIDE = 'icon-slide',
  UNDERLINE = 'underline',
  SHINY = 'shiny',
  GHOST = 'ghost',
  PILL = 'pill',
  MAGNETIC = 'magnetic',
  SKEWED = 'skewed',
  DASHED = 'dashed',
  DOUBLE_RING = 'double-ring',
  BLOB = 'blob'
}

export interface ButtonProps {
  variant: ButtonVariant;
  label: string;
  onClick?: () => void;
  className?: string;
}
