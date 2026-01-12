import { Framework, CSSFramework, ComponentLibrary, AppType, AppTypeStyles } from '../types';
import { mergeAppTypeStyles } from './appTypeStyles';

/**
 * Framework-specific styling utilities
 * Applies different class names and styles based on selected framework/CSS/component library
 */

export interface FrameworkStyles {
  button: {
    primary: string;
    secondary: string;
    outline: string;
    ghost: string;
    destructive: string;
    cta?: string;
    purchase?: string;
  };
  card: string;
  input: string;
  badge: string;
  alert: string;
  spacing: string;
  borderRadius: string;
  typography?: {
    heading: string;
    body: string;
    emphasis: string;
  };
  layout?: {
    container: string;
    section: string;
    grid: string;
  };
  componentEmphasis?: string[];
}

/**
 * Get framework-specific button styles
 */
const getButtonStyles = (
  framework: Framework,
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary
): FrameworkStyles['button'] => {
  // Base Tailwind styles (default)
  let base = {
    primary: 'px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium',
    secondary: 'px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 transition-colors font-medium',
    outline: 'px-4 py-2 border border-input bg-background rounded-md hover:bg-accent hover:text-accent-foreground transition-colors font-medium',
    ghost: 'px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors font-medium',
    destructive: 'px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors font-medium',
  };

  // Material Design styles
  if (cssFramework === 'material' || componentLibrary === 'mui') {
    base = {
      primary: 'px-4 py-2 bg-primary text-white rounded hover:shadow-md transition-all font-medium uppercase text-xs tracking-wide',
      secondary: 'px-4 py-2 bg-secondary text-white rounded hover:shadow-md transition-all font-medium uppercase text-xs tracking-wide',
      outline: 'px-4 py-2 border-2 border-primary text-primary bg-transparent rounded hover:bg-primary/10 transition-all font-medium uppercase text-xs tracking-wide',
      ghost: 'px-4 py-2 text-primary hover:bg-primary/10 rounded transition-all font-medium uppercase text-xs tracking-wide',
      destructive: 'px-4 py-2 bg-destructive text-white rounded hover:shadow-md transition-all font-medium uppercase text-xs tracking-wide',
    };
  }

  // Bootstrap styles
  if (cssFramework === 'bootstrap') {
    base = {
      primary: 'px-4 py-2 bg-primary text-white rounded border-0 hover:opacity-90 transition-opacity font-medium',
      secondary: 'px-4 py-2 bg-secondary text-white rounded border-0 hover:opacity-90 transition-opacity font-medium',
      outline: 'px-4 py-2 border-2 border-primary text-primary bg-transparent rounded hover:bg-primary hover:text-white transition-all font-medium',
      ghost: 'px-4 py-2 text-primary hover:underline rounded transition-all font-medium',
      destructive: 'px-4 py-2 bg-destructive text-white rounded border-0 hover:opacity-90 transition-opacity font-medium',
    };
  }

  // Ant Design styles
  if (cssFramework === 'ant-design' || componentLibrary === 'ant-design') {
    base = {
      primary: 'px-4 py-2 bg-primary text-white rounded hover:bg-primary/90 transition-all font-medium shadow-sm',
      secondary: 'px-4 py-2 bg-secondary text-white rounded hover:bg-secondary/90 transition-all font-medium shadow-sm',
      outline: 'px-4 py-2 border border-primary text-primary bg-white rounded hover:border-primary/80 hover:text-primary/80 transition-all font-medium',
      ghost: 'px-4 py-2 text-primary hover:bg-primary/10 rounded transition-all font-medium',
      destructive: 'px-4 py-2 bg-destructive text-white rounded hover:bg-destructive/90 transition-all font-medium shadow-sm',
    };
  }

  // Chakra UI styles
  if (cssFramework === 'chakra' || componentLibrary === 'chakra') {
    base = {
      primary: 'px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium shadow-sm',
      secondary: 'px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium shadow-sm',
      outline: 'px-4 py-2 border-2 border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium',
      ghost: 'px-4 py-2 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-4 py-2 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium shadow-sm',
    };
  }

  // Next.js-specific adjustments (React-based, but with SSR optimizations)
  if (framework === 'nextjs') {
    // Next.js uses React patterns but with performance optimizations
    base.primary = base.primary + ' font-semibold';
    base.secondary = base.secondary + ' font-semibold';
  }

  // Vue-specific adjustments
  if (framework === 'vue') {
    // Vue tends to use more rounded corners
    base.primary = base.primary.replace('rounded', 'rounded-lg');
    base.secondary = base.secondary.replace('rounded', 'rounded-lg');
    base.outline = base.outline.replace('rounded', 'rounded-lg');
    base.ghost = base.ghost.replace('rounded', 'rounded-lg');
    base.destructive = base.destructive.replace('rounded', 'rounded-lg');
  }

  // Angular-specific adjustments
  if (framework === 'angular') {
    // Angular Material style
    base.primary = base.primary + ' mat-elevation-z2';
    base.secondary = base.secondary + ' mat-elevation-z2';
  }

  // Svelte-specific adjustments
  if (framework === 'svelte') {
    // Svelte tends to be minimal
    base.primary = base.primary.replace('font-medium', 'font-normal');
    base.secondary = base.secondary.replace('font-medium', 'font-normal');
  }

  // Three.js and Babylon.js - 3D graphics libraries
  if (componentLibrary === 'threejs' || componentLibrary === 'babylonjs') {
    // 3D libraries often use more modern, sleek styling
    base.primary = base.primary.replace('rounded-md', 'rounded-lg').replace('rounded', 'rounded-lg');
    base.secondary = base.secondary.replace('rounded-md', 'rounded-lg').replace('rounded', 'rounded-lg');
    base.outline = base.outline.replace('rounded-md', 'rounded-lg').replace('rounded', 'rounded-lg');
    base.ghost = base.ghost.replace('rounded-md', 'rounded-lg').replace('rounded', 'rounded-lg');
    base.destructive = base.destructive.replace('rounded-md', 'rounded-lg').replace('rounded', 'rounded-lg');
  }

  return base;
};

/**
 * Get framework-specific card styles
 */
const getCardStyles = (
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary
): string => {
  let base = 'p-6 border border-border rounded-lg bg-card';

  if (cssFramework === 'material' || componentLibrary === 'mui') {
    base = 'p-6 rounded bg-card shadow-md hover:shadow-lg transition-shadow';
  }

  if (cssFramework === 'bootstrap') {
    base = 'p-6 rounded bg-card border border-border shadow-sm';
  }

  if (cssFramework === 'ant-design' || componentLibrary === 'ant-design') {
    base = 'p-6 rounded bg-card border border-border shadow-sm hover:shadow-md transition-shadow';
  }

  if (cssFramework === 'chakra' || componentLibrary === 'chakra') {
    base = 'p-6 rounded-lg bg-card border border-border shadow-sm';
  }

  return base;
};

/**
 * Get framework-specific input styles
 */
const getInputStyles = (
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary
): string => {
  let base = 'w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring';

  if (cssFramework === 'material' || componentLibrary === 'mui') {
    base = 'w-full px-3 py-2 border-b-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors';
  }

  if (cssFramework === 'bootstrap') {
    base = 'w-full px-3 py-2 border border-input rounded bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary';
  }

  if (cssFramework === 'ant-design' || componentLibrary === 'ant-design') {
    base = 'w-full px-3 py-2 border border-input rounded bg-background focus:outline-none focus:border-primary focus:shadow-sm transition-all';
  }

  if (cssFramework === 'chakra' || componentLibrary === 'chakra') {
    base = 'w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary';
  }

  return base;
};

/**
 * Get framework-specific badge styles
 */
const getBadgeStyles = (
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary
): string => {
  let base = 'px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary';

  if (cssFramework === 'material' || componentLibrary === 'mui') {
    base = 'px-2 py-1 text-xs font-medium rounded bg-primary text-white';
  }

  if (cssFramework === 'bootstrap') {
    base = 'px-2 py-1 text-xs font-medium rounded bg-primary text-white';
  }

  if (cssFramework === 'ant-design' || componentLibrary === 'ant-design') {
    base = 'px-2 py-1 text-xs font-medium rounded bg-primary/10 text-primary border border-primary/20';
  }

  if (cssFramework === 'chakra' || componentLibrary === 'chakra') {
    base = 'px-2 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary';
  }

  return base;
};

/**
 * Get framework-specific alert styles
 */
const getAlertStyles = (
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary
): string => {
  let base = 'p-4 border rounded-lg bg-muted';

  if (cssFramework === 'material' || componentLibrary === 'mui') {
    base = 'p-4 rounded bg-muted shadow-sm';
  }

  if (cssFramework === 'bootstrap') {
    base = 'p-4 rounded border bg-muted';
  }

  if (cssFramework === 'ant-design' || componentLibrary === 'ant-design') {
    base = 'p-4 rounded border bg-muted';
  }

  if (cssFramework === 'chakra' || componentLibrary === 'chakra') {
    base = 'p-4 rounded-lg bg-muted';
  }

  return base;
};

/**
 * Get framework-specific spacing
 */
const getSpacing = (
  cssFramework: CSSFramework
): string => {
  if (cssFramework === 'bootstrap') {
    return 'gap-3'; // Bootstrap uses different spacing
  }
  return 'gap-4'; // Default Tailwind spacing
};

/**
 * Get framework-specific border radius
 */
const getBorderRadius = (
  framework: Framework,
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary
): string => {
  // 3D libraries prefer more rounded corners
  if (componentLibrary === 'threejs' || componentLibrary === 'babylonjs') {
    return 'rounded-lg';
  }
  if (framework === 'vue' || framework === 'nextjs') {
    return 'rounded-lg'; // Vue and Next.js tend to use more rounded
  }
  if (cssFramework === 'material') {
    return 'rounded'; // Material uses standard rounded
  }
  if (cssFramework === 'bootstrap') {
    return 'rounded'; // Bootstrap standard
  }
  return 'rounded-md'; // Default Tailwind
};

/**
 * Get complete framework styles (merged with app type styles)
 */
export const getFrameworkStyles = (
  framework: Framework,
  cssFramework: CSSFramework,
  componentLibrary: ComponentLibrary,
  appType: AppType = 'default'
): AppTypeStyles => {
  const baseStyles: FrameworkStyles = {
    button: getButtonStyles(framework, cssFramework, componentLibrary),
    card: getCardStyles(cssFramework, componentLibrary),
    input: getInputStyles(cssFramework, componentLibrary),
    badge: getBadgeStyles(cssFramework, componentLibrary),
    alert: getAlertStyles(cssFramework, componentLibrary),
    spacing: getSpacing(cssFramework),
    borderRadius: getBorderRadius(framework, cssFramework, componentLibrary),
  };

  // Merge with app type styles
  return mergeAppTypeStyles(appType, baseStyles);
};

