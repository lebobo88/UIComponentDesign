import { AppType, AppTypeStyles } from '../types';

/**
 * Comprehensive App Type Styling System
 * Each app type has specific component styles, layouts, and visual treatments
 */

export const appTypeStyles: Record<AppType, AppTypeStyles> = {
  // E-commerce - Focus on product display, shopping cart, checkout
  ecommerce: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-all font-semibold shadow-md',
      outline: 'px-6 py-3 border-2 border-primary text-primary bg-transparent rounded-lg hover:bg-primary hover:text-white transition-all font-semibold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-lg transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-all font-semibold shadow-md',
      cta: 'px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all font-bold text-lg',
      purchase: 'px-8 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all font-bold text-lg',
    },
    card: 'p-6 border border-border rounded-xl bg-card shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1',
    input: 'w-full px-4 py-3 border-2 border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-medium',
    badge: 'px-3 py-1 text-sm font-bold rounded-full bg-primary text-white shadow-md',
    alert: 'p-4 border-2 rounded-xl bg-muted shadow-md',
    spacing: 'gap-6',
    borderRadius: 'rounded-xl',
    typography: {
      heading: 'font-bold text-3xl tracking-tight',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
    },
    componentEmphasis: ['cards', 'buttons', 'badges', 'images', 'pricing'],
  },

  // SaaS - Focus on features, pricing, signup
  saas: {
    button: {
      primary: 'px-6 py-2.5 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium shadow-sm hover:shadow-md',
      secondary: 'px-6 py-2.5 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-6 py-2.5 border border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium',
      ghost: 'px-6 py-2.5 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-6 py-2.5 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium',
      cta: 'px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all font-semibold',
    },
    card: 'p-6 border border-border rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow',
    input: 'w-full px-4 py-2.5 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-2.5 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary',
    alert: 'p-4 border rounded-lg bg-muted',
    spacing: 'gap-4',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-2xl',
      body: 'text-sm leading-relaxed',
      emphasis: 'font-medium text-base',
    },
    layout: {
      container: 'max-w-6xl mx-auto px-4',
      section: 'py-8',
      grid: 'grid grid-cols-1 md:grid-cols-3 gap-4',
    },
    componentEmphasis: ['forms', 'tables', 'modals', 'pricing'],
  },

  // Dashboard - Data visualization, tables, metrics
  dashboard: {
    button: {
      primary: 'px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium',
      secondary: 'px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-4 py-2 border border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium',
      ghost: 'px-4 py-2 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-4 py-2 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium',
    },
    card: 'p-4 border border-border rounded-md bg-card shadow-sm',
    input: 'w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm',
    badge: 'px-2 py-0.5 text-xs font-medium rounded bg-primary/10 text-primary',
    alert: 'p-3 border rounded-md bg-muted text-sm',
    spacing: 'gap-3',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-xl',
      body: 'text-sm',
      emphasis: 'font-medium text-sm',
    },
    layout: {
      container: 'max-w-full mx-auto px-4',
      section: 'py-4',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3',
    },
    componentEmphasis: ['tables', 'charts', 'cards', 'badges', 'progress'],
  },

  // Portfolio - Showcase work, creative presentation
  portfolio: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-medium shadow-lg hover:shadow-xl',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-full hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-6 py-3 border-2 border-primary text-primary bg-transparent rounded-full hover:bg-primary hover:text-white transition-all font-medium',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-full transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-full hover:bg-destructive/90 transition-all font-medium',
    },
    card: 'p-0 border-0 rounded-2xl bg-card shadow-2xl hover:shadow-3xl transition-all overflow-hidden',
    input: 'w-full px-4 py-3 border-2 border-input rounded-full bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-4 py-1.5 text-sm font-medium rounded-full bg-primary/10 text-primary',
    alert: 'p-6 border-2 rounded-2xl bg-muted shadow-lg',
    spacing: 'gap-8',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-bold text-4xl tracking-tight',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-6',
      section: 'py-16',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    },
    componentEmphasis: ['images', 'cards', 'navigation', 'animations'],
  },

  // Blog - Content-focused, readability
  blog: {
    button: {
      primary: 'px-5 py-2.5 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium',
      secondary: 'px-5 py-2.5 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-5 py-2.5 border border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium',
      ghost: 'px-5 py-2.5 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-5 py-2.5 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium',
    },
    card: 'p-6 border border-border rounded-lg bg-card shadow-sm',
    input: 'w-full px-4 py-2.5 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-2.5 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary',
    alert: 'p-4 border-l-4 border-primary rounded-md bg-muted',
    spacing: 'gap-6',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-bold text-3xl leading-tight',
      body: 'text-base leading-relaxed text-foreground',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-4xl mx-auto px-4',
      section: 'py-8',
      grid: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    },
    componentEmphasis: ['typography', 'images', 'quotes', 'navigation'],
  },

  // Social Media - Interactive, engaging
  social: {
    button: {
      primary: 'px-5 py-2.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-medium shadow-md hover:shadow-lg',
      secondary: 'px-5 py-2.5 bg-secondary text-white rounded-full hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-5 py-2.5 border-2 border-primary text-primary bg-transparent rounded-full hover:bg-primary hover:text-white transition-all font-medium',
      ghost: 'px-5 py-2.5 text-primary hover:bg-primary/10 rounded-full transition-all font-medium',
      destructive: 'px-5 py-2.5 bg-destructive text-white rounded-full hover:bg-destructive/90 transition-all font-medium',
    },
    card: 'p-4 border border-border rounded-2xl bg-card shadow-md hover:shadow-lg transition-all',
    input: 'w-full px-4 py-3 border border-input rounded-full bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-3 py-1 text-xs font-bold rounded-full bg-primary text-white',
    alert: 'p-4 border rounded-2xl bg-muted shadow-sm',
    spacing: 'gap-4',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-bold text-2xl',
      body: 'text-sm leading-relaxed',
      emphasis: 'font-semibold text-base',
    },
    layout: {
      container: 'max-w-4xl mx-auto px-4',
      section: 'py-6',
      grid: 'grid grid-cols-1 md:grid-cols-2 gap-4',
    },
    componentEmphasis: ['avatars', 'buttons', 'cards', 'forms', 'badges'],
  },

  // Gaming - Bold, energetic
  gaming: {
    button: {
      primary: 'px-6 py-3 bg-gradient-to-r from-primary via-accent to-primary text-white rounded-lg hover:shadow-2xl transform hover:scale-105 transition-all font-bold text-lg border-2 border-primary/50',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-all font-bold shadow-lg',
      outline: 'px-6 py-3 border-4 border-primary text-primary bg-transparent rounded-lg hover:bg-primary hover:text-white transition-all font-bold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/20 rounded-lg transition-all font-bold',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-all font-bold shadow-lg',
    },
    card: 'p-6 border-4 border-primary/30 rounded-xl bg-card shadow-2xl hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all',
    input: 'w-full px-4 py-3 border-4 border-input rounded-lg bg-background focus:outline-none focus:ring-4 focus:ring-primary focus:border-primary transition-all font-bold',
    badge: 'px-4 py-2 text-sm font-bold rounded-lg bg-primary text-white shadow-lg border-2 border-primary/50',
    alert: 'p-4 border-4 rounded-xl bg-muted shadow-xl',
    spacing: 'gap-6',
    borderRadius: 'rounded-xl',
    typography: {
      heading: 'font-black text-4xl tracking-tight uppercase',
      body: 'text-base font-medium',
      emphasis: 'font-bold text-xl uppercase',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-3 gap-6',
    },
    componentEmphasis: ['buttons', 'badges', 'progress', 'cards', 'animations'],
  },

  // Healthcare - Clean, trustworthy
  healthcare: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-semibold shadow-sm',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-semibold',
      outline: 'px-6 py-3 border-2 border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-semibold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-semibold',
    },
    card: 'p-6 border-2 border-border rounded-lg bg-card shadow-sm',
    input: 'w-full px-4 py-3 border-2 border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-3 py-1 text-xs font-semibold rounded-md bg-green-100 text-green-800',
    alert: 'p-4 border-2 border-blue-200 rounded-lg bg-blue-50',
    spacing: 'gap-4',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-2xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-6xl mx-auto px-4',
      section: 'py-8',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
    },
    componentEmphasis: ['forms', 'cards', 'alerts', 'badges', 'tables'],
  },

  // Finance - Professional, secure
  finance: {
    button: {
      primary: 'px-5 py-2.5 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium shadow-sm',
      secondary: 'px-5 py-2.5 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-5 py-2.5 border border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium',
      ghost: 'px-5 py-2.5 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-5 py-2.5 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium',
    },
    card: 'p-5 border border-border rounded-md bg-card shadow-sm',
    input: 'w-full px-3 py-2.5 border border-input rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm',
    badge: 'px-2.5 py-0.5 text-xs font-medium rounded bg-primary/10 text-primary',
    alert: 'p-3 border rounded-md bg-muted text-sm',
    spacing: 'gap-3',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-xl',
      body: 'text-sm',
      emphasis: 'font-medium text-base',
    },
    layout: {
      container: 'max-w-6xl mx-auto px-4',
      section: 'py-6',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3',
    },
    componentEmphasis: ['tables', 'charts', 'forms', 'cards', 'badges'],
  },

  // Education - Clear, accessible
  education: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-semibold shadow-md',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-all font-semibold',
      outline: 'px-6 py-3 border-2 border-primary text-primary bg-transparent rounded-lg hover:bg-primary/10 transition-all font-semibold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-lg transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-all font-semibold',
    },
    card: 'p-6 border-2 border-border rounded-lg bg-card shadow-md',
    input: 'w-full px-4 py-3 border-2 border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-3 py-1.5 text-sm font-semibold rounded-lg bg-primary/10 text-primary',
    alert: 'p-4 border-2 rounded-lg bg-muted shadow-sm',
    spacing: 'gap-6',
    borderRadius: 'rounded-lg',
    typography: {
      heading: 'font-bold text-3xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-6xl mx-auto px-4',
      section: 'py-10',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    },
    componentEmphasis: ['cards', 'buttons', 'forms', 'progress', 'badges'],
  },

  // Real Estate - Professional, visual
  realestate: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-semibold shadow-lg',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-all font-semibold',
      outline: 'px-6 py-3 border-2 border-primary text-primary bg-transparent rounded-lg hover:bg-primary hover:text-white transition-all font-semibold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-lg transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-all font-semibold',
    },
    card: 'p-0 border border-border rounded-xl bg-card shadow-xl hover:shadow-2xl transition-all overflow-hidden',
    input: 'w-full px-4 py-3 border-2 border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-3 py-1.5 text-sm font-semibold rounded-lg bg-primary text-white shadow-md',
    alert: 'p-4 border-2 rounded-xl bg-muted shadow-md',
    spacing: 'gap-6',
    borderRadius: 'rounded-xl',
    typography: {
      heading: 'font-bold text-3xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    },
    componentEmphasis: ['images', 'cards', 'buttons', 'badges', 'forms'],
  },

  // Food - Appetizing, warm
  food: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-full hover:bg-secondary/90 transition-all font-bold',
      outline: 'px-6 py-3 border-3 border-primary text-primary bg-transparent rounded-full hover:bg-primary hover:text-white transition-all font-bold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-full transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-full hover:bg-destructive/90 transition-all font-bold',
    },
    card: 'p-6 border-2 border-border rounded-2xl bg-card shadow-xl hover:shadow-2xl transition-all',
    input: 'w-full px-4 py-3 border-2 border-input rounded-full bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-4 py-2 text-sm font-bold rounded-full bg-primary text-white shadow-md',
    alert: 'p-4 border-2 rounded-2xl bg-muted shadow-lg',
    spacing: 'gap-6',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-black text-4xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-bold text-xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
    },
    componentEmphasis: ['images', 'cards', 'buttons', 'badges', 'forms'],
  },

  // Travel - Adventurous, inspiring
  travel: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-semibold shadow-lg hover:shadow-xl',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-all font-semibold',
      outline: 'px-6 py-3 border-2 border-primary text-primary bg-transparent rounded-xl hover:bg-primary hover:text-white transition-all font-semibold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-xl transition-all font-medium',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-xl hover:bg-destructive/90 transition-all font-semibold',
    },
    card: 'p-6 border border-border rounded-2xl bg-card shadow-lg hover:shadow-2xl transition-all overflow-hidden',
    input: 'w-full px-4 py-3 border-2 border-input rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-3 py-1.5 text-sm font-semibold rounded-xl bg-primary/10 text-primary',
    alert: 'p-4 border-2 rounded-2xl bg-muted shadow-md',
    spacing: 'gap-6',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-bold text-3xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    },
    componentEmphasis: ['images', 'cards', 'buttons', 'badges', 'forms'],
  },

  // Landing Page - Conversion-focused
  landing: {
    button: {
      primary: 'px-8 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105',
      secondary: 'px-8 py-4 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-all font-bold text-lg shadow-lg',
      outline: 'px-8 py-4 border-2 border-primary text-primary bg-transparent rounded-lg hover:bg-primary hover:text-white transition-all font-bold text-lg',
      ghost: 'px-8 py-4 text-primary hover:bg-primary/10 rounded-lg transition-all font-semibold text-lg',
      destructive: 'px-8 py-4 bg-destructive text-white rounded-lg hover:bg-destructive/90 transition-all font-bold text-lg',
      cta: 'px-10 py-5 bg-gradient-to-r from-primary to-accent text-white rounded-xl hover:shadow-2xl transform hover:scale-110 transition-all font-black text-xl',
    },
    card: 'p-8 border border-border rounded-2xl bg-card shadow-2xl hover:shadow-3xl transition-all',
    input: 'w-full px-5 py-4 border-2 border-input rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-lg',
    badge: 'px-4 py-2 text-sm font-bold rounded-full bg-primary text-white shadow-lg',
    alert: 'p-6 border-2 rounded-2xl bg-muted shadow-lg',
    spacing: 'gap-8',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-black text-5xl tracking-tight',
      body: 'text-lg leading-relaxed',
      emphasis: 'font-bold text-2xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-20',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8',
    },
    componentEmphasis: ['buttons', 'forms', 'hero', 'testimonials', 'pricing'],
  },

  // Admin - Functional, efficient
  admin: {
    button: {
      primary: 'px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium text-sm',
      secondary: 'px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium text-sm',
      outline: 'px-4 py-2 border border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium text-sm',
      ghost: 'px-4 py-2 text-primary hover:bg-primary/10 rounded-md transition-all font-medium text-sm',
      destructive: 'px-4 py-2 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium text-sm',
    },
    card: 'p-4 border border-border rounded-md bg-card shadow-sm',
    input: 'w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm',
    badge: 'px-2 py-0.5 text-xs font-medium rounded bg-primary/10 text-primary',
    alert: 'p-3 border rounded-md bg-muted text-sm',
    spacing: 'gap-2',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-lg',
      body: 'text-sm',
      emphasis: 'font-medium text-sm',
    },
    layout: {
      container: 'max-w-full mx-auto px-2',
      section: 'py-2',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2',
    },
    componentEmphasis: ['tables', 'forms', 'modals', 'dropdowns', 'tabs'],
  },

  // Mobile - Touch-friendly, compact
  mobile: {
    button: {
      primary: 'px-6 py-4 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-semibold text-base shadow-lg',
      secondary: 'px-6 py-4 bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-all font-semibold text-base',
      outline: 'px-6 py-4 border-2 border-primary text-primary bg-transparent rounded-xl hover:bg-primary/10 transition-all font-semibold text-base',
      ghost: 'px-6 py-4 text-primary hover:bg-primary/10 rounded-xl transition-all font-medium text-base',
      destructive: 'px-6 py-4 bg-destructive text-white rounded-xl hover:bg-destructive/90 transition-all font-semibold text-base',
    },
    card: 'p-5 border border-border rounded-2xl bg-card shadow-md',
    input: 'w-full px-4 py-4 border-2 border-input rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base',
    badge: 'px-3 py-1.5 text-sm font-semibold rounded-xl bg-primary/10 text-primary',
    alert: 'p-4 border-2 rounded-2xl bg-muted shadow-sm',
    spacing: 'gap-4',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-bold text-2xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-full mx-auto px-4',
      section: 'py-6',
      grid: 'grid grid-cols-1 gap-4',
    },
    componentEmphasis: ['buttons', 'cards', 'forms', 'navigation', 'switches'],
  },

  // Enterprise - Professional, scalable
  enterprise: {
    button: {
      primary: 'px-5 py-2.5 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-medium shadow-sm',
      secondary: 'px-5 py-2.5 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-medium',
      outline: 'px-5 py-2.5 border border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-medium',
      ghost: 'px-5 py-2.5 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-5 py-2.5 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-medium',
    },
    card: 'p-5 border border-border rounded-md bg-card shadow-sm',
    input: 'w-full px-3 py-2.5 border border-input rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm',
    badge: 'px-2.5 py-0.5 text-xs font-medium rounded bg-primary/10 text-primary',
    alert: 'p-3 border rounded-md bg-muted text-sm',
    spacing: 'gap-3',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-xl',
      body: 'text-sm',
      emphasis: 'font-medium text-base',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-6',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3',
    },
    componentEmphasis: ['tables', 'forms', 'charts', 'modals', 'navigation'],
  },

  // Creative - Artistic, expressive
  creative: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-bold shadow-2xl hover:shadow-3xl transform hover:rotate-1',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-full hover:bg-secondary/90 transition-all font-bold',
      outline: 'px-6 py-3 border-4 border-primary text-primary bg-transparent rounded-full hover:bg-primary hover:text-white transition-all font-bold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/20 rounded-full transition-all font-bold',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-full hover:bg-destructive/90 transition-all font-bold',
    },
    card: 'p-6 border-4 border-border rounded-3xl bg-card shadow-2xl hover:shadow-3xl transition-all transform hover:rotate-1',
    input: 'w-full px-4 py-3 border-4 border-input rounded-full bg-background focus:outline-none focus:ring-4 focus:ring-primary focus:border-primary transition-all font-bold',
    badge: 'px-4 py-2 text-sm font-black rounded-full bg-primary text-white shadow-xl',
    alert: 'p-4 border-4 rounded-3xl bg-muted shadow-xl',
    spacing: 'gap-8',
    borderRadius: 'rounded-3xl',
    typography: {
      heading: 'font-black text-5xl tracking-tight',
      body: 'text-base leading-relaxed',
      emphasis: 'font-black text-2xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-6',
      section: 'py-16',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8',
    },
    componentEmphasis: ['animations', 'images', 'cards', 'buttons', 'badges'],
  },

  // News - Informative, readable
  news: {
    button: {
      primary: 'px-5 py-2.5 bg-primary text-white rounded-md hover:bg-primary/90 transition-all font-semibold',
      secondary: 'px-5 py-2.5 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-all font-semibold',
      outline: 'px-5 py-2.5 border-2 border-primary text-primary bg-transparent rounded-md hover:bg-primary/10 transition-all font-semibold',
      ghost: 'px-5 py-2.5 text-primary hover:bg-primary/10 rounded-md transition-all font-medium',
      destructive: 'px-5 py-2.5 bg-destructive text-white rounded-md hover:bg-destructive/90 transition-all font-semibold',
    },
    card: 'p-5 border border-border rounded-lg bg-card shadow-sm',
    input: 'w-full px-4 py-2.5 border-2 border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all',
    badge: 'px-3 py-1 text-xs font-bold rounded-md bg-primary text-white',
    alert: 'p-4 border-l-4 border-primary rounded-md bg-muted',
    spacing: 'gap-4',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-bold text-2xl leading-tight',
      body: 'text-base leading-relaxed',
      emphasis: 'font-semibold text-lg',
    },
    layout: {
      container: 'max-w-5xl mx-auto px-4',
      section: 'py-8',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
    },
    componentEmphasis: ['typography', 'images', 'cards', 'navigation', 'badges'],
  },

  // Music - Energetic, rhythmic
  music: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-bold shadow-xl hover:shadow-2xl transform hover:scale-110',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-full hover:bg-secondary/90 transition-all font-bold',
      outline: 'px-6 py-3 border-3 border-primary text-primary bg-transparent rounded-full hover:bg-primary hover:text-white transition-all font-bold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/20 rounded-full transition-all font-bold',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-full hover:bg-destructive/90 transition-all font-bold',
    },
    card: 'p-6 border-2 border-border rounded-2xl bg-card shadow-xl hover:shadow-2xl transition-all',
    input: 'w-full px-4 py-3 border-2 border-input rounded-full bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-medium',
    badge: 'px-4 py-2 text-sm font-bold rounded-full bg-primary text-white shadow-lg',
    alert: 'p-4 border-2 rounded-2xl bg-muted shadow-md',
    spacing: 'gap-6',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-black text-4xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-bold text-xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
    },
    componentEmphasis: ['players', 'cards', 'buttons', 'badges', 'animations'],
  },

  // Fitness - Energetic, motivational
  fitness: {
    button: {
      primary: 'px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105',
      secondary: 'px-6 py-3 bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-all font-bold',
      outline: 'px-6 py-3 border-3 border-primary text-primary bg-transparent rounded-xl hover:bg-primary hover:text-white transition-all font-bold',
      ghost: 'px-6 py-3 text-primary hover:bg-primary/10 rounded-xl transition-all font-semibold',
      destructive: 'px-6 py-3 bg-destructive text-white rounded-xl hover:bg-destructive/90 transition-all font-bold',
    },
    card: 'p-6 border-2 border-border rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all',
    input: 'w-full px-4 py-3 border-2 border-input rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all font-semibold',
    badge: 'px-4 py-2 text-sm font-bold rounded-xl bg-primary text-white shadow-md',
    alert: 'p-4 border-2 rounded-2xl bg-muted shadow-md',
    spacing: 'gap-6',
    borderRadius: 'rounded-2xl',
    typography: {
      heading: 'font-black text-4xl',
      body: 'text-base leading-relaxed',
      emphasis: 'font-bold text-xl',
    },
    layout: {
      container: 'max-w-7xl mx-auto px-4',
      section: 'py-12',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    },
    componentEmphasis: ['progress', 'cards', 'buttons', 'badges', 'charts'],
  },

  // Default - Balanced, versatile
  default: {
    button: {
      primary: 'px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium',
      secondary: 'px-4 py-2 bg-secondary text-white rounded-md hover:bg-secondary/90 transition-colors font-medium',
      outline: 'px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors font-medium',
      ghost: 'px-4 py-2 hover:bg-muted rounded-md transition-colors font-medium',
      destructive: 'px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors font-medium',
    },
    card: 'p-4 border border-border rounded-lg bg-card',
    input: 'w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring',
    badge: 'px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary',
    alert: 'p-4 border rounded-lg bg-muted',
    spacing: 'gap-4',
    borderRadius: 'rounded-md',
    typography: {
      heading: 'font-semibold text-xl',
      body: 'text-sm',
      emphasis: 'font-medium text-base',
    },
    layout: {
      container: 'max-w-6xl mx-auto px-4',
      section: 'py-6',
      grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
    },
    componentEmphasis: ['cards', 'buttons', 'forms'],
  },
};

/**
 * Get app type-specific styles
 */
export const getAppTypeStyles = (appType: AppType): AppTypeStyles => {
  return appTypeStyles[appType] || appTypeStyles.default;
};

/**
 * Merge app type styles with framework styles
 * App type styles take precedence, but framework-specific adjustments can be layered on top
 */
export const mergeAppTypeStyles = (
  appType: AppType,
  frameworkStyles: {
    button: { primary: string; secondary: string; outline: string; ghost: string; destructive: string };
    card: string;
    input: string;
    badge: string;
    alert: string;
    spacing: string;
    borderRadius: string;
  }
): AppTypeStyles => {
  const appStyles = getAppTypeStyles(appType);
  
  // For buttons, we can optionally blend framework styles with app type styles
  // For now, app type styles take full precedence for a more distinct look
  return {
    button: {
      primary: appStyles.button.primary,
      secondary: appStyles.button.secondary,
      outline: appStyles.button.outline,
      ghost: appStyles.button.ghost,
      destructive: appStyles.button.destructive,
      ...(appStyles.button.cta && { cta: appStyles.button.cta }),
      ...(appStyles.button.purchase && { purchase: appStyles.button.purchase }),
    },
    card: appStyles.card,
    input: appStyles.input,
    badge: appStyles.badge,
    alert: appStyles.alert,
    spacing: appStyles.spacing,
    borderRadius: appStyles.borderRadius,
    typography: appStyles.typography,
    layout: appStyles.layout,
    componentEmphasis: appStyles.componentEmphasis,
  };
};

