import { DesignSystem, ColorPalette, Typography, SpacingScale, BorderRadiusScale, ShadowScale } from '../types';

/**
 * AI-Powered Template Generator
 * Uses color theory, design principles, and algorithmic generation
 * to create infinite unique design system templates
 */

// Color theory constants
const COLOR_HUES = {
  warm: [0, 30, 60], // Red, Orange, Yellow
  cool: [180, 210, 240], // Cyan, Blue
  neutral: [0, 0, 0], // Grays
  vibrant: [270, 300, 330], // Purple, Magenta, Pink
  nature: [120, 150, 90], // Green variations
  earth: [30, 45, 15], // Brown, Tan, Olive
};

export const MOOD_PALETTES = {
  professional: { saturation: [40, 60], lightness: [30, 50], baseHue: [200, 240] },
  energetic: { saturation: [70, 100], lightness: [40, 60], baseHue: [0, 60] },
  calm: { saturation: [30, 50], lightness: [50, 70], baseHue: [180, 220] },
  luxury: { saturation: [20, 40], lightness: [20, 40], baseHue: [0, 360] },
  playful: { saturation: [80, 100], lightness: [50, 70], baseHue: [0, 360] },
  minimal: { saturation: [0, 20], lightness: [40, 90], baseHue: [0, 360] },
  dark: { saturation: [40, 70], lightness: [20, 40], baseHue: [0, 360] },
  light: { saturation: [30, 60], lightness: [70, 95], baseHue: [0, 360] },
};

// Typography options
const FONT_FAMILIES = [
  "'Inter', system-ui, sans-serif",
  "'Roboto', sans-serif",
  "'Poppins', sans-serif",
  "'Nunito', sans-serif",
  "'Open Sans', sans-serif",
  "'Lato', sans-serif",
  "'Montserrat', sans-serif",
  "'Raleway', sans-serif",
  "'Source Sans Pro', sans-serif",
  "'Work Sans', sans-serif",
];

const HEADING_FAMILIES = [
  "'Inter', system-ui, sans-serif",
  "'Poppins', sans-serif",
  "'Montserrat', sans-serif",
  "'Raleway', sans-serif",
  "'Playfair Display', serif",
  "'Cormorant Garamond', serif",
  "'Space Grotesk', sans-serif",
  "'Orbitron', sans-serif",
];

// Industry/Theme keywords for name generation
const THEME_KEYWORDS = {
  industries: ['Healthcare', 'Finance', 'Education', 'E-commerce', 'Technology', 'Creative', 'Fitness', 'Food', 'Travel', 'Music', 'Gaming', 'Fashion', 'Real Estate', 'Legal', 'Media', 'Consulting', 'Startup', 'Corporate', 'Luxury', 'Wellness'],
  styles: ['Modern', 'Classic', 'Minimal', 'Bold', 'Elegant', 'Vibrant', 'Calm', 'Energetic', 'Professional', 'Playful', 'Dark', 'Light', 'Warm', 'Cool', 'Natural', 'Urban', 'Vintage', 'Futuristic'],
  moods: ['Trust', 'Energy', 'Calm', 'Luxury', 'Innovation', 'Growth', 'Adventure', 'Comfort', 'Power', 'Serenity'],
};

/**
 * Generate a random HSL color
 */
const generateHSLColor = (
  hueRange: [number, number] = [0, 360],
  satRange: [number, number] = [40, 80],
  lightRange: [number, number] = [30, 70]
): string => {
  const hue = Math.floor(Math.random() * (hueRange[1] - hueRange[0]) + hueRange[0]);
  const saturation = Math.floor(Math.random() * (satRange[1] - satRange[0]) + satRange[0]);
  const lightness = Math.floor(Math.random() * (lightRange[1] - lightRange[0]) + lightRange[0]);
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

/**
 * Convert HSL to Hex
 */
const hslToHex = (h: number, s: number, l: number): string => {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

/**
 * Generate a harmonious color palette
 */
const generateColorPalette = (mood: string = 'professional'): ColorPalette => {
  const moodKey = mood as keyof typeof MOOD_PALETTES;
  const moodConfig = MOOD_PALETTES[moodKey] || MOOD_PALETTES.professional;
  const baseHue = Math.floor(Math.random() * (moodConfig.baseHue[1] - moodConfig.baseHue[0]) + moodConfig.baseHue[0]);
  
  // Primary color - main brand color
  const primarySat = Math.floor(Math.random() * (moodConfig.saturation[1] - moodConfig.saturation[0]) + moodConfig.saturation[0]);
  const primaryLight = Math.floor(Math.random() * (moodConfig.lightness[1] - moodConfig.lightness[0]) + moodConfig.lightness[0]);
  const primary = hslToHex(baseHue, primarySat, primaryLight);
  
  // Secondary - complementary or analogous
  const secondaryHue = (baseHue + 30 + Math.random() * 60) % 360;
  const secondarySat = Math.max(20, primarySat - 20);
  const secondaryLight = primaryLight + (Math.random() > 0.5 ? 10 : -10);
  const secondary = hslToHex(secondaryHue, secondarySat, Math.max(20, Math.min(80, secondaryLight)));
  
  // Accent - vibrant complement
  const accentHue = (baseHue + 180 + Math.random() * 60 - 30) % 360;
  const accentSat = Math.min(100, primarySat + 20);
  const accentLight = primaryLight;
  const accent = hslToHex(accentHue, accentSat, accentLight);
  
  // Background - light or dark based on mood
  const isDark = mood === 'dark';
  const bgLight = isDark ? 5 + Math.random() * 10 : 95 + Math.random() * 5;
  const bgSat = isDark ? 10 + Math.random() * 20 : 0;
  const bgHue = isDark ? baseHue : 0;
  const background = hslToHex(bgHue, bgSat, bgLight);
  
  // Foreground - opposite of background
  const fgLight = isDark ? 90 + Math.random() * 10 : 5 + Math.random() * 10;
  const foreground = hslToHex(0, 0, fgLight);
  
  // Muted colors
  const mutedLight = isDark ? 15 + Math.random() * 10 : 95 + Math.random() * 5;
  const muted = hslToHex(0, 0, mutedLight);
  const mutedForeground = hslToHex(0, 0, isDark ? 60 + Math.random() * 20 : 40 + Math.random() * 20);
  
  // Border and input
  const borderLight = isDark ? 20 + Math.random() * 10 : 85 + Math.random() * 10;
  const border = hslToHex(0, 0, borderLight);
  const input = border;
  
  // Ring (focus) - use primary
  const ring = primary;
  
  // Destructive - red
  const destructive = hslToHex(0, 70 + Math.random() * 20, 50 + Math.random() * 10);
  
  // Success - green
  const success = hslToHex(140 + Math.random() * 20, 60 + Math.random() * 20, 45 + Math.random() * 10);
  
  // Warning - yellow/orange
  const warning = hslToHex(40 + Math.random() * 20, 80 + Math.random() * 15, 50 + Math.random() * 10);
  
  // Info - blue
  const info = hslToHex(200 + Math.random() * 40, 60 + Math.random() * 20, 50 + Math.random() * 10);
  
  return {
    primary,
    secondary,
    accent,
    background,
    foreground,
    muted,
    mutedForeground,
    border,
    input,
    ring,
    destructive,
    destructiveForeground: isDark ? '#ffffff' : '#ffffff',
    success,
    warning,
    info,
  };
};

/**
 * Generate typography system
 */
const generateTypography = (style: 'modern' | 'classic' | 'playful' | 'elegant' = 'modern'): Typography => {
  const fontMap = {
    modern: FONT_FAMILIES.slice(0, 5),
    classic: FONT_FAMILIES.slice(5, 10),
    playful: ['Nunito', 'Poppins', 'Comic Sans'].map(f => `'${f}', sans-serif`),
    elegant: HEADING_FAMILIES.filter(f => f.includes('serif') || f.includes('Display')),
  };
  
  const fonts = fontMap[style];
  const fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
  const headingFamily = style === 'elegant' 
    ? HEADING_FAMILIES[Math.floor(Math.random() * HEADING_FAMILIES.length)]
    : fontFamily;
  
  // Generate size scale with variation
  const baseSize = 0.75 + Math.random() * 0.25; // 0.75-1.0rem base
  const scaleFactor = 1.15 + Math.random() * 0.1; // 1.15-1.25
  
  const sizes = {
    xs: `${baseSize * 0.75}rem`,
    sm: `${baseSize * 0.875}rem`,
    base: `${baseSize}rem`,
    lg: `${baseSize * scaleFactor}rem`,
    xl: `${baseSize * scaleFactor * scaleFactor}rem`,
    '2xl': `${baseSize * scaleFactor * scaleFactor * scaleFactor}rem`,
    '3xl': `${baseSize * scaleFactor * scaleFactor * scaleFactor * scaleFactor}rem`,
    '4xl': `${baseSize * scaleFactor * scaleFactor * scaleFactor * scaleFactor * scaleFactor}rem`,
  };
  
  // Weights
  const weights = {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  };
  
  return {
    fontFamily,
    headingFamily,
    sizes,
    weights,
  };
};

/**
 * Generate spacing scale
 */
const generateSpacing = (): SpacingScale => {
  const baseUnit = 0.25 + Math.random() * 0.25; // 0.25-0.5rem base
  const multiplier = 1.5 + Math.random() * 0.5; // 1.5-2.0x
  
  return {
    xs: `${baseUnit}rem`,
    sm: `${baseUnit * 2}rem`,
    md: `${baseUnit * 4}rem`,
    lg: `${baseUnit * 6}rem`,
    xl: `${baseUnit * 8}rem`,
    '2xl': `${baseUnit * 12}rem`,
    '3xl': `${baseUnit * 16}rem`,
  };
};

/**
 * Generate border radius scale
 */
const generateBorderRadius = (style: 'sharp' | 'rounded' | 'very-rounded' = 'rounded'): BorderRadiusScale => {
  const baseMap = {
    sharp: [0.125, 0.25],
    rounded: [0.375, 0.75],
    'very-rounded': [0.75, 1.5],
  };
  
  const [min, max] = baseMap[style];
  const base = min + Math.random() * (max - min);
  
  return {
    sm: `${base * 0.5}rem`,
    md: `${base}rem`,
    lg: `${base * 1.5}rem`,
    xl: `${base * 2}rem`,
    full: '9999px',
  };
};

/**
 * Generate shadow scale
 */
const generateShadows = (intensity: 'subtle' | 'moderate' | 'dramatic' = 'moderate'): ShadowScale => {
  const intensityMap = {
    subtle: [0.03, 0.08],
    moderate: [0.1, 0.25],
    dramatic: [0.3, 0.6],
  };
  
  const [min, max] = intensityMap[intensity];
  
  const generateShadow = (blur: number, spread: number, opacity: number) => {
    return `0 ${blur}px ${blur * 1.5}px ${spread}px rgba(0, 0, 0, ${opacity})`;
  };
  
  return {
    sm: generateShadow(1, 0, min + Math.random() * (max - min) * 0.5),
    md: generateShadow(4, -1, min + Math.random() * (max - min)),
    lg: generateShadow(10, -3, min + Math.random() * (max - min) * 1.2),
    xl: generateShadow(20, -5, min + Math.random() * (max - min) * 1.5),
    '2xl': generateShadow(25, -12, min + Math.random() * (max - min) * 2),
  };
};

/**
 * Generate a random template name
 */
const generateTemplateName = (): string => {
  const industry = THEME_KEYWORDS.industries[Math.floor(Math.random() * THEME_KEYWORDS.industries.length)];
  const style = THEME_KEYWORDS.styles[Math.floor(Math.random() * THEME_KEYWORDS.styles.length)];
  return `${industry} ${style}`;
};

/**
 * Generate a complete design system template
 */
export const generateTemplate = (options?: {
  mood?: string;
  style?: 'modern' | 'classic' | 'playful' | 'elegant';
  borderRadiusStyle?: 'sharp' | 'rounded' | 'very-rounded';
  shadowIntensity?: 'subtle' | 'moderate' | 'dramatic';
  name?: string;
  description?: string;
}): DesignSystem => {
  const mood = (options?.mood || Object.keys(MOOD_PALETTES)[Math.floor(Math.random() * Object.keys(MOOD_PALETTES).length)]) as keyof typeof MOOD_PALETTES;
  const style = options?.style || (['modern', 'classic', 'playful', 'elegant'][Math.floor(Math.random() * 4)] as 'modern' | 'classic' | 'playful' | 'elegant');
  const borderRadiusStyle = options?.borderRadiusStyle || (['sharp', 'rounded', 'very-rounded'][Math.floor(Math.random() * 3)] as 'sharp' | 'rounded' | 'very-rounded');
  const shadowIntensity = options?.shadowIntensity || (['subtle', 'moderate', 'dramatic'][Math.floor(Math.random() * 3)] as 'subtle' | 'moderate' | 'dramatic');
  
  const name = options?.name || generateTemplateName();
  const description = options?.description || `AI-generated ${mood} design system with ${style} typography and ${borderRadiusStyle} styling.`;
  
  const id = `ai-generated-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  
  return {
    id,
    name,
    description,
    colors: generateColorPalette(mood),
    typography: generateTypography(style),
    spacing: generateSpacing(),
    borderRadius: generateBorderRadius(borderRadiusStyle),
    shadows: generateShadows(shadowIntensity),
    createdAt: new Date().toISOString(),
  };
};

/**
 * Generate multiple templates with variations
 */
export const generateTemplates = (count: number, options?: {
  mood?: string;
  style?: 'modern' | 'classic' | 'playful' | 'elegant';
}): DesignSystem[] => {
  return Array.from({ length: count }, () => generateTemplate(options));
};

/**
 * Get available moods for generation
 */
export const getAvailableMoods = (): string[] => {
  return Object.keys(MOOD_PALETTES);
};

/**
 * Get available styles for generation
 */
export const getAvailableStyles = (): ('modern' | 'classic' | 'playful' | 'elegant')[] => {
  return ['modern', 'classic', 'playful', 'elegant'];
};

