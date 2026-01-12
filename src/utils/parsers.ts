import { DesignSystem } from '../types';
import Papa from 'papaparse';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt();

export const parseJSON = (content: string): Partial<DesignSystem> => {
  try {
    const parsed = JSON.parse(content);
    return parsed;
  } catch (error) {
    throw new Error('Invalid JSON format');
  }
};

export const parseCSV = (content: string): Partial<DesignSystem> => {
  return new Promise((resolve, reject) => {
    Papa.parse(content, {
      header: true,
      complete: (results) => {
        try {
          const designSystem: Partial<DesignSystem> = {
            colors: {} as any,
            typography: {} as any,
            spacing: {} as any,
            borderRadius: {} as any,
            shadows: {} as any,
          };

          results.data.forEach((row: any) => {
            const category = row.category?.toLowerCase();
            const key = row.key;
            const value = row.value;

            if (!category || !key || !value) return;

            switch (category) {
              case 'color':
              case 'colors':
                designSystem.colors = designSystem.colors || {} as any;
                (designSystem.colors as any)[key] = value;
                break;
              case 'spacing':
                designSystem.spacing = designSystem.spacing || {} as any;
                (designSystem.spacing as any)[key] = value;
                break;
              case 'radius':
              case 'borderradius':
                designSystem.borderRadius = designSystem.borderRadius || {} as any;
                (designSystem.borderRadius as any)[key] = value;
                break;
              case 'shadow':
              case 'shadows':
                designSystem.shadows = designSystem.shadows || {} as any;
                (designSystem.shadows as any)[key] = value;
                break;
            }
          });

          resolve(designSystem);
        } catch (error) {
          reject(new Error('Failed to parse CSV data'));
        }
      },
      error: (error) => {
        reject(new Error(`CSV parsing error: ${error.message}`));
      },
    });
  });
};

export const parseMarkdown = (content: string): Partial<DesignSystem> => {
  const designSystem: Partial<DesignSystem> = {
    colors: {} as any,
    spacing: {} as any,
    borderRadius: {} as any,
    shadows: {} as any,
  };

  // Parse markdown to extract design tokens
  const lines = content.split('\n');
  let currentSection = '';

  lines.forEach(line => {
    const trimmed = line.trim();
    
    // Detect sections
    if (trimmed.startsWith('#')) {
      currentSection = trimmed.replace(/^#+\s*/, '').toLowerCase();
    }
    
    // Parse key-value pairs (looking for patterns like: key: value or - key: value)
    const match = trimmed.match(/^-?\s*(\w+):\s*(.+)$/);
    if (match) {
      const [, key, value] = match;
      
      if (currentSection.includes('color')) {
        designSystem.colors = designSystem.colors || {} as any;
        (designSystem.colors as any)[key] = value.trim();
      } else if (currentSection.includes('spacing')) {
        designSystem.spacing = designSystem.spacing || {} as any;
        (designSystem.spacing as any)[key] = value.trim();
      } else if (currentSection.includes('radius')) {
        designSystem.borderRadius = designSystem.borderRadius || {} as any;
        (designSystem.borderRadius as any)[key] = value.trim();
      } else if (currentSection.includes('shadow')) {
        designSystem.shadows = designSystem.shadows || {} as any;
        (designSystem.shadows as any)[key] = value.trim();
      }
    }
  });

  return designSystem;
};

export const parsePlainText = (content: string): Partial<DesignSystem> => {
  // Try to extract design tokens from plain text
  const designSystem: Partial<DesignSystem> = {
    colors: {} as any,
    description: content.substring(0, 200) + '...',
  };

  // Look for hex colors
  const hexColors = content.match(/#[0-9A-Fa-f]{6}/g);
  if (hexColors) {
    const colorNames = ['primary', 'secondary', 'accent', 'background', 'foreground'];
    hexColors.slice(0, 5).forEach((color, index) => {
      if (designSystem.colors) {
        (designSystem.colors as any)[colorNames[index]] = color;
      }
    });
  }

  return designSystem;
};

