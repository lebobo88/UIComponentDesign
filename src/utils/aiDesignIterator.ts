import { DesignSystem, AIConfig } from '../types';
import { AIApiService } from './aiApiService';
import { iterateSemantic } from './semanticDesignIterator';

interface AIIterationRequest {
  currentDesign: DesignSystem;
  instruction: string;
  context?: {
    industry?: string;
    targetAudience?: string;
    mood?: string;
  };
}

/**
 * Iterate design using AI API (with fallback to semantic)
 */
export const iterateWithAI = async (
  request: AIIterationRequest,
  config?: AIConfig
): Promise<DesignSystem> => {
  // If no config or AI not enabled, fallback to semantic
  if (!config || !config.enabled || !config.apiKey) {
    console.warn('AI not configured, falling back to semantic iteration');
    return iterateSemantic(request.currentDesign, request.instruction);
  }

  try {
    const aiService = new AIApiService(config);
    const response = await aiService.iterateWithAI(request);
    return response.designSystem;
  } catch (error) {
    console.error('AI iteration failed, falling back to semantic:', error);
    // Fallback to semantic iteration on error
    return iterateSemantic(request.currentDesign, request.instruction);
  }
};

/**
 * Get AI suggestions for design improvements
 */
export const getAISuggestions = async (
  design: DesignSystem,
  config?: AIConfig
): Promise<string[]> => {
  if (!config || !config.enabled || !config.apiKey) {
    return [];
  }

  try {
    const aiService = new AIApiService(config);
    return await aiService.getAISuggestions(design);
  } catch (error) {
    console.error('AI suggestions failed:', error);
    return [];
  }
};

/**
 * Test AI API connection
 */
export const testAIConnection = async (config: AIConfig): Promise<boolean> => {
  if (!config.enabled || !config.apiKey) {
    return false;
  }

  try {
    const aiService = new AIApiService(config);
    // Create a minimal test request
    const mockDesign: DesignSystem = {
      id: 'test',
      name: 'Test',
      colors: {
        primary: '#000000',
        secondary: '#ffffff',
        accent: '#000000',
        background: '#ffffff',
        foreground: '#000000',
        muted: '#f0f0f0',
        mutedForeground: '#666666',
        border: '#e0e0e0',
        input: '#ffffff',
        ring: '#000000',
        destructive: '#ff0000',
        destructiveForeground: '#ffffff',
      },
      typography: {
        fontFamily: 'sans-serif',
        sizes: {
          xs: '0.75rem',
          sm: '0.875rem',
          base: '1rem',
          lg: '1.125rem',
          xl: '1.25rem',
          '2xl': '1.5rem',
          '3xl': '1.875rem',
          '4xl': '2.25rem',
        },
        weights: {
          normal: 400,
          medium: 500,
          semibold: 600,
          bold: 700,
        },
      },
      spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
      },
      borderRadius: {
        sm: '0.125rem',
        md: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
      shadows: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 2px 4px rgba(0,0,0,0.1)',
        lg: '0 4px 8px rgba(0,0,0,0.1)',
        xl: '0 8px 16px rgba(0,0,0,0.1)',
        '2xl': '0 16px 32px rgba(0,0,0,0.1)',
      },
    };

    await aiService.iterateWithAI({
      currentDesign: mockDesign,
      instruction: 'test',
    });
    
    return true;
  } catch (error) {
    console.error('AI connection test failed:', error);
    return false;
  }
};

