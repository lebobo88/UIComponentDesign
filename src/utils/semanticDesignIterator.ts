import { DesignSystem, IterationOptions } from '../types';
import { createVariation } from './designIterator';

interface SemanticPattern {
  instruction: RegExp;
  adjustments: IterationOptions;
}

const SEMANTIC_PATTERNS: SemanticPattern[] = [
  // Professional/Corporate
  {
    instruction: /(more|increase|enhance).*(professional|corporate|business|formal|serious)/i,
    adjustments: {
      adjustColors: { contrast: 15, brightness: -5 },
      adjustTypography: { scale: 0.95, weight: 'bolder' },
      adjustSpacing: { multiplier: 1.1 },
      adjustBorderRadius: { style: 'sharper' },
    },
  },
  // Warm/Friendly
  {
    instruction: /(warmer|warm|friendly|inviting|cozy|welcoming)/i,
    adjustments: {
      adjustColors: { primary: { hue: -30, saturation: 10 } },
    },
  },
  // Cool/Calm
  {
    instruction: /(cooler|cool|calm|serene|peaceful|relaxing)/i,
    adjustments: {
      adjustColors: { primary: { hue: 30, saturation: -10 } },
    },
  },
  // Modern/Minimal
  {
    instruction: /(more|increase).*(modern|minimal|minimalist|clean|simple|sleek)/i,
    adjustments: {
      adjustColors: { contrast: -10, brightness: 10 },
      adjustSpacing: { multiplier: 1.2 },
      adjustBorderRadius: { style: 'rounder' },
    },
  },
  // Bold/Energetic
  {
    instruction: /(more|increase).*(bold|energetic|vibrant|dynamic|powerful|strong)/i,
    adjustments: {
      adjustColors: { primary: { saturation: 30 }, contrast: 20 },
      adjustTypography: { scale: 1.1, weight: 'bolder' },
    },
  },
  // Calm/Serene
  {
    instruction: /(more|increase).*(calm|serene|peaceful|relaxing|gentle|soft)/i,
    adjustments: {
      adjustColors: { primary: { saturation: -20, lightness: 10 }, brightness: 5 },
      adjustSpacing: { multiplier: 1.15 },
    },
  },
  // Accessible/Readable
  {
    instruction: /(more|increase|improve).*(accessible|readable|readability|contrast|clear|legible)/i,
    adjustments: {
      adjustColors: { contrast: 25 },
      adjustTypography: { scale: 1.05 },
    },
  },
  // Dark mode
  {
    instruction: /(dark|darker|dark mode|night|dark theme)/i,
    adjustments: {
      adjustColors: { brightness: -40, contrast: 15 },
    },
  },
  // Light mode
  {
    instruction: /(light|lighter|bright|brighten|light mode|light theme)/i,
    adjustments: {
      adjustColors: { brightness: 30, contrast: 10 },
    },
  },
  // Spacious
  {
    instruction: /(more|increase).*(spacious|space|breathing room|roomy|open)/i,
    adjustments: {
      adjustSpacing: { multiplier: 1.3 },
    },
  },
  // Compact
  {
    instruction: /(more|increase).*(compact|tight|condensed|dense|packed)/i,
    adjustments: {
      adjustSpacing: { multiplier: 0.7 },
    },
  },
  // Rounded
  {
    instruction: /(more|increase).*(rounded|round|soft edges|smooth corners)/i,
    adjustments: {
      adjustBorderRadius: { style: 'rounder' },
    },
  },
  // Sharp
  {
    instruction: /(more|increase).*(sharp|sharp edges|angular|geometric|square)/i,
    adjustments: {
      adjustBorderRadius: { style: 'sharper' },
    },
  },
  // Larger text
  {
    instruction: /(larger|bigger|increase).*(text|font|typography|type|size)/i,
    adjustments: {
      adjustTypography: { scale: 1.15 },
    },
  },
  // Smaller text
  {
    instruction: /(smaller|reduce|decrease).*(text|font|typography|type|size)/i,
    adjustments: {
      adjustTypography: { scale: 0.85 },
    },
  },
  // Elegant
  {
    instruction: /(more|increase).*(elegant|refined|sophisticated|classy|polished)/i,
    adjustments: {
      adjustColors: { brightness: -5, contrast: 10 },
      adjustTypography: { scale: 0.98, weight: 'bolder' },
      adjustSpacing: { multiplier: 1.1 },
    },
  },
  // Playful
  {
    instruction: /(more|increase).*(playful|fun|cheerful|lively|energetic)/i,
    adjustments: {
      adjustColors: { primary: { saturation: 25 }, brightness: 10 },
      adjustTypography: { scale: 1.05 },
      adjustBorderRadius: { style: 'rounder' },
    },
  },
];

/**
 * Extract keywords from instruction and create basic adjustments
 */
const iterateWithKeywords = (
  base: DesignSystem,
  instruction: string,
  intensity: number
): DesignSystem => {
  const lowerInstruction = instruction.toLowerCase();
  const adjustments: IterationOptions = {};
  
  // Color keywords
  if (lowerInstruction.includes('warmer') || lowerInstruction.includes('warm')) {
    adjustments.adjustColors = { primary: { hue: -30 * intensity, saturation: 10 * intensity } };
  } else if (lowerInstruction.includes('cooler') || lowerInstruction.includes('cool')) {
    adjustments.adjustColors = { primary: { hue: 30 * intensity, saturation: -10 * intensity } };
  } else if (lowerInstruction.includes('brighter') || lowerInstruction.includes('bright')) {
    adjustments.adjustColors = { brightness: 20 * intensity };
  } else if (lowerInstruction.includes('darker') || lowerInstruction.includes('dark')) {
    adjustments.adjustColors = { brightness: -20 * intensity };
  } else if (lowerInstruction.includes('contrast')) {
    adjustments.adjustColors = { contrast: 20 * intensity };
  }
  
  // Typography keywords
  if (lowerInstruction.includes('larger') || lowerInstruction.includes('bigger')) {
    adjustments.adjustTypography = { scale: 1.1 * intensity };
  } else if (lowerInstruction.includes('smaller')) {
    adjustments.adjustTypography = { scale: 0.9 * intensity };
  }
  
  // Spacing keywords
  if (lowerInstruction.includes('spacious') || lowerInstruction.includes('more space')) {
    adjustments.adjustSpacing = { multiplier: 1.2 * intensity };
  } else if (lowerInstruction.includes('compact') || lowerInstruction.includes('tighter')) {
    adjustments.adjustSpacing = { multiplier: 0.8 * intensity };
  }
  
  // Border radius keywords
  if (lowerInstruction.includes('rounded') || lowerInstruction.includes('round')) {
    adjustments.adjustBorderRadius = { style: 'rounder' };
  } else if (lowerInstruction.includes('sharp') || lowerInstruction.includes('angular')) {
    adjustments.adjustBorderRadius = { style: 'sharper' };
  }
  
  // If no adjustments found, return original
  if (Object.keys(adjustments).length === 0) {
    return base;
  }
  
  return createVariation(base, adjustments, `${base.name} - ${instruction}`);
};

/**
 * Parse semantic instruction and apply adjustments
 * This uses pre-trained patterns (no AI calls)
 */
export const iterateSemantic = (
  base: DesignSystem,
  instruction: string,
  intensity: number = 1.0 // 0.5 = subtle, 1.0 = normal, 2.0 = strong
): DesignSystem => {
  // Find matching pattern
  const pattern = SEMANTIC_PATTERNS.find(p => 
    p.instruction.test(instruction)
  );
  
  if (!pattern) {
    // Fallback: try to extract keywords
    return iterateWithKeywords(base, instruction, intensity);
  }
  
  // Apply adjustments with intensity multiplier
  const adjustedOptions: IterationOptions = {
    adjustColors: pattern.adjustments.adjustColors ? {
      ...pattern.adjustments.adjustColors,
      contrast: pattern.adjustments.adjustColors.contrast 
        ? pattern.adjustments.adjustColors.contrast * intensity 
        : undefined,
      brightness: pattern.adjustments.adjustColors.brightness 
        ? pattern.adjustments.adjustColors.brightness * intensity 
        : undefined,
      primary: pattern.adjustments.adjustColors.primary ? {
        ...pattern.adjustments.adjustColors.primary,
        hue: pattern.adjustments.adjustColors.primary.hue 
          ? pattern.adjustments.adjustColors.primary.hue * intensity 
          : undefined,
        saturation: pattern.adjustments.adjustColors.primary.saturation 
          ? pattern.adjustments.adjustColors.primary.saturation * intensity 
          : undefined,
        lightness: pattern.adjustments.adjustColors.primary.lightness 
          ? pattern.adjustments.adjustColors.primary.lightness * intensity 
          : undefined,
      } : undefined,
    } : undefined,
    adjustTypography: pattern.adjustments.adjustTypography ? {
      ...pattern.adjustments.adjustTypography,
      scale: pattern.adjustments.adjustTypography.scale 
        ? pattern.adjustments.adjustTypography.scale * intensity 
        : undefined,
    } : undefined,
    adjustSpacing: pattern.adjustments.adjustSpacing ? {
      ...pattern.adjustments.adjustSpacing,
      multiplier: pattern.adjustments.adjustSpacing.multiplier 
        ? pattern.adjustments.adjustSpacing.multiplier * intensity 
        : undefined,
    } : undefined,
    adjustBorderRadius: pattern.adjustments.adjustBorderRadius,
    adjustShadows: pattern.adjustments.adjustShadows,
  };
  
  return createVariation(base, adjustedOptions, `${base.name} - ${instruction}`);
};

