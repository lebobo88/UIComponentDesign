import { DesignSystem, ColorPalette, Typography, SpacingScale, BorderRadiusScale, ShadowScale, IterationOptions } from '../types';

// Helper to convert Hex to HSL
export const hexToHSL = (hex: string): { h: number; s: number; l: number } => {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

// Helper to convert HSL to Hex
export const hslToHex = (h: number, s: number, l: number): string => {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

// Helper to adjust HSL values
export const adjustHSL = (
  hsl: { h: number; s: number; l: number },
  adjustments: { hue?: number; saturation?: number; lightness?: number }
): { h: number; s: number; l: number } => {
  return {
    h: Math.max(0, Math.min(360, (hsl.h + (adjustments.hue || 0) + 360) % 360)),
    s: Math.max(0, Math.min(100, hsl.s + (adjustments.saturation || 0))),
    l: Math.max(0, Math.min(100, hsl.l + (adjustments.lightness || 0))),
  };
};

/**
 * Create a variation of a design system
 */
export const createVariation = (
  base: DesignSystem,
  options: IterationOptions,
  name?: string
): DesignSystem => {
  const newColors = { ...base.colors };
  
  // Adjust colors
  if (options.adjustColors) {
    // Adjust primary color
    if (options.adjustColors.primary) {
      const primaryHSL = hexToHSL(newColors.primary);
      const adjusted = adjustHSL(primaryHSL, options.adjustColors.primary);
      newColors.primary = hslToHex(adjusted.h, adjusted.s, adjusted.l);
    }
    
    // Adjust contrast (affects all colors)
    const contrast = options.adjustColors.contrast;
    if (contrast !== undefined) {
      Object.keys(newColors).forEach(key => {
        const colorValue = newColors[key as keyof ColorPalette];
        if (!colorValue) return;
        const hsl = hexToHSL(colorValue);
        // Increase contrast by pushing lightness away from 50%
        const contrastFactor = contrast / 100;
        if (hsl.l < 50) {
          hsl.l = Math.max(0, hsl.l - (contrastFactor * 20));
        } else {
          hsl.l = Math.min(100, hsl.l + (contrastFactor * 20));
        }
        newColors[key as keyof ColorPalette] = hslToHex(hsl.h, hsl.s, hsl.l);
      });
    }
    
    // Adjust brightness (affects all colors)
    const brightness = options.adjustColors.brightness;
    if (brightness !== undefined) {
      Object.keys(newColors).forEach(key => {
        const colorValue = newColors[key as keyof ColorPalette];
        if (!colorValue) return;
        const hsl = hexToHSL(colorValue);
        hsl.l = Math.max(0, Math.min(100, hsl.l + brightness));
        newColors[key as keyof ColorPalette] = hslToHex(hsl.h, hsl.s, hsl.l);
      });
    }
  }
  
  // Adjust typography
  const newTypography: Typography = { ...base.typography };
  const typographyScale = options.adjustTypography?.scale;
  if (typographyScale) {
    Object.keys(newTypography.sizes).forEach(key => {
      const current = parseFloat(newTypography.sizes[key as keyof typeof newTypography.sizes]);
      newTypography.sizes[key as keyof typeof newTypography.sizes] = 
        `${current * typographyScale}rem`;
    });
  }
  
  if (options.adjustTypography?.weight) {
    const weightMap: Record<string, Record<string, number>> = {
      lighter: { normal: 300, medium: 400, semibold: 500, bold: 600 },
      normal: { normal: 400, medium: 500, semibold: 600, bold: 700 },
      bolder: { normal: 500, medium: 600, semibold: 700, bold: 800 },
    };
    const newWeights = weightMap[options.adjustTypography.weight] || weightMap.normal;
    newTypography.weights = { ...newTypography.weights, ...newWeights };
  }
  
  // Adjust spacing
  const newSpacing: SpacingScale = { ...base.spacing };
  const spacingMultiplier = options.adjustSpacing?.multiplier;
  if (spacingMultiplier) {
    Object.keys(newSpacing).forEach(key => {
      const current = parseFloat(newSpacing[key as keyof SpacingScale]);
      newSpacing[key as keyof SpacingScale] = 
        `${current * spacingMultiplier}rem`;
    });
  }
  
  // Adjust border radius
  const newBorderRadius: BorderRadiusScale = { ...base.borderRadius };
  if (options.adjustBorderRadius?.style) {
    let multiplier = 1;
    if (options.adjustBorderRadius.style === 'sharper') {
      multiplier = 0.5;
    } else if (options.adjustBorderRadius.style === 'rounder') {
      multiplier = 1.5;
    }
    
    Object.keys(newBorderRadius).forEach(key => {
      if (key !== 'full') {
        const current = parseFloat(newBorderRadius[key as keyof BorderRadiusScale]);
        newBorderRadius[key as keyof BorderRadiusScale] = 
          `${current * multiplier}rem`;
      }
    });
  }
  
  // Adjust shadows
  const newShadows: ShadowScale = { ...base.shadows };
  if (options.adjustShadows?.intensity) {
    const intensityMap: Record<string, number> = {
      subtle: 0.5,
      moderate: 1.0,
      dramatic: 1.5,
    };
    const multiplier = intensityMap[options.adjustShadows.intensity] || 1.0;
    
    Object.keys(newShadows).forEach(key => {
      const shadow = newShadows[key as keyof ShadowScale];
      // Extract opacity from shadow string and adjust
      const match = shadow.match(/rgba\(0,\s*0,\s*0,\s*([\d.]+)\)/);
      if (match) {
        const opacity = parseFloat(match[1]) * multiplier;
        const newOpacity = Math.min(0.3, opacity);
        newShadows[key as keyof ShadowScale] = shadow.replace(
          /rgba\(0,\s*0,\s*0,\s*[\d.]+\)/,
          `rgba(0, 0, 0, ${newOpacity})`
        );
      }
    });
  }
  
  return {
    ...base,
    id: `variation-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    name: name || `${base.name} (Variation)`,
    colors: newColors,
    typography: newTypography,
    spacing: newSpacing,
    borderRadius: newBorderRadius,
    shadows: newShadows,
    createdAt: new Date().toISOString(),
  };
};

/**
 * Generate quick preset variations
 */
export const generateVariations = (
  base: DesignSystem,
  count: number = 5
): DesignSystem[] => {
  const variations: DesignSystem[] = [];
  
  const presets: Array<{ name: string; options: IterationOptions }> = [
    {
      name: 'Lighter',
      options: {
        adjustColors: { brightness: 20 },
      },
    },
    {
      name: 'Darker',
      options: {
        adjustColors: { brightness: -20 },
      },
    },
    {
      name: 'High Contrast',
      options: {
        adjustColors: { contrast: 30 },
      },
    },
    {
      name: 'Warmer',
      options: {
        adjustColors: { primary: { hue: -30, saturation: 10 } },
      },
    },
    {
      name: 'Cooler',
      options: {
        adjustColors: { primary: { hue: 30, saturation: 10 } },
      },
    },
    {
      name: 'More Spacious',
      options: {
        adjustSpacing: { multiplier: 1.3 },
      },
    },
    {
      name: 'Compact',
      options: {
        adjustSpacing: { multiplier: 0.7 },
      },
    },
    {
      name: 'Rounded',
      options: {
        adjustBorderRadius: { style: 'rounder' },
      },
    },
    {
      name: 'Sharp',
      options: {
        adjustBorderRadius: { style: 'sharper' },
      },
    },
    {
      name: 'Larger Text',
      options: {
        adjustTypography: { scale: 1.15 },
      },
    },
  ];
  
  // Use presets up to count, then generate random variations
  for (let i = 0; i < Math.min(count, presets.length); i++) {
    variations.push(createVariation(base, presets[i].options, `${base.name} - ${presets[i].name}`));
  }
  
  // Generate random variations if more are needed
  for (let i = presets.length; i < count; i++) {
    const randomOptions: IterationOptions = {
      adjustColors: {
        primary: {
          hue: Math.floor(Math.random() * 60 - 30),
          saturation: Math.floor(Math.random() * 20 - 10),
          lightness: Math.floor(Math.random() * 20 - 10),
        },
        contrast: Math.floor(Math.random() * 40 - 20),
        brightness: Math.floor(Math.random() * 30 - 15),
      },
      adjustTypography: {
        scale: 0.9 + Math.random() * 0.2,
      },
      adjustSpacing: {
        multiplier: 0.8 + Math.random() * 0.4,
      },
    };
    variations.push(createVariation(base, randomOptions, `${base.name} - Random ${i + 1}`));
  }
  
  return variations;
};

