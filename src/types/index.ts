export interface DesignSystem {
  id: string;
  name: string;
  description?: string;
  colors: ColorPalette;
  typography: Typography;
  spacing: SpacingScale;
  borderRadius: BorderRadiusScale;
  shadows: ShadowScale;
  components?: ComponentStyles;
  createdAt?: string;
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  input: string;
  ring: string;
  destructive: string;
  destructiveForeground: string;
  success?: string;
  warning?: string;
  info?: string;
}

export interface Typography {
  fontFamily: string;
  headingFamily?: string;
  sizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
  };
  weights: {
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
}

export interface SpacingScale {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
}

export interface BorderRadiusScale {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  full: string;
}

export interface ShadowScale {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
}

export interface ComponentStyles {
  button?: Record<string, string>;
  input?: Record<string, string>;
  card?: Record<string, string>;
  [key: string]: Record<string, string> | undefined;
}

export type Framework = 'react' | 'nextjs' | 'vue' | 'angular' | 'svelte' | 'solid';
export type CSSFramework = 'tailwind' | 'bootstrap' | 'material' | 'chakra' | 'ant-design' | 'custom';
export type ComponentLibrary = 'shadcn' | 'mui' | 'ant-design' | 'chakra' | 'mantine' | 'threejs' | 'babylonjs' | 'custom';

export type AppType = 
  | 'ecommerce' 
  | 'saas' 
  | 'dashboard' 
  | 'portfolio' 
  | 'blog' 
  | 'social' 
  | 'gaming' 
  | 'healthcare' 
  | 'finance' 
  | 'education' 
  | 'realestate' 
  | 'food' 
  | 'travel' 
  | 'landing' 
  | 'admin' 
  | 'mobile' 
  | 'enterprise' 
  | 'creative' 
  | 'news' 
  | 'music' 
  | 'fitness' 
  | 'default';

export interface AppTypeStyles {
  button: {
    primary: string;
    secondary: string;
    outline: string;
    ghost: string;
    destructive: string;
    cta?: string; // Call-to-action specific
    purchase?: string; // E-commerce specific
  };
  card: string;
  input: string;
  badge: string;
  alert: string;
  spacing: string;
  borderRadius: string;
  typography: {
    heading: string;
    body: string;
    emphasis: string;
  };
  layout: {
    container: string;
    section: string;
    grid: string;
  };
  componentEmphasis: string[]; // Which components to emphasize
}

export interface AppSettings {
  framework: Framework;
  cssFramework: CSSFramework;
  componentLibrary: ComponentLibrary;
  appType: AppType;
  currentDesignSystem: string;
}

// Design Iteration Types
export interface IterationOptions {
  adjustColors?: {
    primary?: { hue?: number; saturation?: number; lightness?: number };
    contrast?: number; // -100 to +100
    brightness?: number; // -100 to +100
  };
  adjustTypography?: {
    scale?: number; // 0.8 to 1.2
    weight?: 'lighter' | 'normal' | 'bolder';
  };
  adjustSpacing?: {
    multiplier?: number; // 0.5 to 2.0
  };
  adjustBorderRadius?: {
    style?: 'sharper' | 'same' | 'rounder';
  };
  adjustShadows?: {
    intensity?: 'subtle' | 'moderate' | 'dramatic';
  };
}

export interface DesignVersion {
  id: string;
  baseId: string; // Original design system ID
  designSystem: DesignSystem;
  instruction?: string; // What was requested
  mode: 'manual' | 'semantic' | 'ai';
  createdAt: string;
  parentVersionId?: string; // For branching
}

export interface AIConfig {
  provider?: 'openai' | 'anthropic' | 'custom';
  apiKey?: string;
  enabled: boolean;
  endpoint?: string; // For custom provider
}

