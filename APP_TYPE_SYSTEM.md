# App Type System - Comprehensive Guide

## Overview

The App Type System is a comprehensive styling and component system that adapts the entire UI based on the type of application being built. Each app type has unique component styles, layouts, typography, spacing, and visual treatments that are optimized for that specific use case.

## Supported App Types

### 1. **E-commerce**
- **Focus**: Product display, shopping cart, checkout
- **Button Style**: Large, rounded, with hover effects and shadows
- **Special Features**: CTA buttons, Purchase buttons
- **Component Emphasis**: Cards, buttons, badges, images, pricing
- **Layout**: Wide grid (4 columns), generous spacing
- **Border Radius**: Rounded-xl (more rounded)
- **Typography**: Bold headings, readable body text

### 2. **SaaS**
- **Focus**: Features, pricing, signup
- **Button Style**: Clean, professional, medium-sized
- **Special Features**: CTA buttons for signup
- **Component Emphasis**: Forms, tables, modals, pricing
- **Layout**: 3-column grid, moderate spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, compact body

### 3. **Dashboard**
- **Focus**: Data visualization, tables, metrics
- **Button Style**: Compact, functional
- **Component Emphasis**: Tables, charts, cards, badges, progress
- **Layout**: Dense 4-column grid, minimal spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, small body text

### 4. **Portfolio**
- **Focus**: Showcase work, creative presentation
- **Button Style**: Rounded-full (pill-shaped), bold
- **Component Emphasis**: Images, cards, navigation, animations
- **Layout**: 3-column grid, generous spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Bold, large headings, expressive

### 5. **Blog**
- **Focus**: Content-focused, readability
- **Button Style**: Standard, readable
- **Component Emphasis**: Typography, images, quotes, navigation
- **Layout**: Narrow 2-column grid, comfortable spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Bold headings, relaxed body text

### 6. **Social Media**
- **Focus**: Interactive, engaging
- **Button Style**: Rounded-full, medium-sized
- **Component Emphasis**: Avatars, buttons, cards, forms, badges
- **Layout**: 2-column grid, moderate spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Bold headings, compact body

### 7. **Gaming**
- **Focus**: Bold, energetic
- **Button Style**: Gradient backgrounds, large, bold text, hover animations
- **Component Emphasis**: Buttons, badges, progress, cards, animations
- **Layout**: 3-column grid, generous spacing
- **Border Radius**: Rounded-xl (rounded)
- **Typography**: Black, uppercase, large headings

### 8. **Healthcare**
- **Focus**: Clean, trustworthy
- **Button Style**: Professional, semibold
- **Component Emphasis**: Forms, cards, alerts, badges, tables
- **Layout**: 3-column grid, moderate spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, readable body

### 9. **Finance**
- **Focus**: Professional, secure
- **Button Style**: Conservative, medium-sized
- **Component Emphasis**: Tables, charts, forms, cards, badges
- **Layout**: Dense 4-column grid, minimal spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, small body

### 10. **Education**
- **Focus**: Clear, accessible
- **Button Style**: Rounded-lg, semibold
- **Component Emphasis**: Cards, buttons, forms, progress, badges
- **Layout**: 3-column grid, generous spacing
- **Border Radius**: Rounded-lg (rounded)
- **Typography**: Bold headings, relaxed body

### 11. **Real Estate**
- **Focus**: Professional, visual
- **Button Style**: Rounded-lg, semibold, with shadows
- **Component Emphasis**: Images, cards, buttons, badges, forms
- **Layout**: 3-column grid, generous spacing
- **Border Radius**: Rounded-xl (rounded)
- **Typography**: Bold headings, readable body

### 12. **Food & Restaurant**
- **Focus**: Appetizing, warm
- **Button Style**: Rounded-full, bold, with hover scale
- **Component Emphasis**: Images, cards, buttons, badges, forms
- **Layout**: 4-column grid, generous spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Black headings, warm body text

### 13. **Travel**
- **Focus**: Adventurous, inspiring
- **Button Style**: Rounded-xl, semibold, with shadows
- **Component Emphasis**: Images, cards, buttons, badges, forms
- **Layout**: 3-column grid, generous spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Bold headings, relaxed body

### 14. **Landing Page**
- **Focus**: Conversion-focused
- **Button Style**: Large, bold, with gradients and animations
- **Special Features**: CTA buttons, large hero buttons
- **Component Emphasis**: Buttons, forms, hero, testimonials, pricing
- **Layout**: 3-column grid, very generous spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Black, large headings, readable body

### 15. **Admin Panel**
- **Focus**: Functional, efficient
- **Button Style**: Small, compact
- **Component Emphasis**: Tables, forms, modals, dropdowns, tabs
- **Layout**: Dense 4-column grid, minimal spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, small body

### 16. **Mobile App**
- **Focus**: Touch-friendly, compact
- **Button Style**: Large touch targets, rounded-xl
- **Component Emphasis**: Buttons, cards, forms, navigation, switches
- **Layout**: Single column, moderate spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Bold headings, readable body

### 17. **Enterprise**
- **Focus**: Professional, scalable
- **Button Style**: Standard, professional
- **Component Emphasis**: Tables, forms, charts, modals, navigation
- **Layout**: 4-column grid, moderate spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, small body

### 18. **Creative**
- **Focus**: Artistic, expressive
- **Button Style**: Rounded-full, bold, with rotation effects
- **Component Emphasis**: Animations, images, cards, buttons, badges
- **Layout**: 4-column grid, very generous spacing
- **Border Radius**: Rounded-3xl (extremely rounded)
- **Typography**: Black, very large headings

### 19. **News & Media**
- **Focus**: Informative, readable
- **Button Style**: Standard, semibold
- **Component Emphasis**: Typography, images, cards, navigation, badges
- **Layout**: 3-column grid, moderate spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Bold headings, relaxed body

### 20. **Music**
- **Focus**: Energetic, rhythmic
- **Button Style**: Rounded-full, bold, with scale effects
- **Component Emphasis**: Players, cards, buttons, badges, animations
- **Layout**: 4-column grid, generous spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Black, large headings

### 21. **Fitness**
- **Focus**: Energetic, motivational
- **Button Style**: Rounded-xl, bold, with scale effects
- **Component Emphasis**: Progress, cards, buttons, badges, charts
- **Layout**: 3-column grid, generous spacing
- **Border Radius**: Rounded-2xl (very rounded)
- **Typography**: Black, large headings

### 22. **Default**
- **Focus**: Balanced, versatile
- **Button Style**: Standard, medium
- **Component Emphasis**: Cards, buttons, forms
- **Layout**: 3-column grid, moderate spacing
- **Border Radius**: Rounded-md (standard)
- **Typography**: Semibold headings, standard body

## How It Works

### Style Application
1. **Base Framework Styles**: Applied first based on framework/CSS/component library
2. **App Type Override**: App type styles take precedence and completely override base styles
3. **Component Rendering**: Components use merged styles for consistent app-type-specific appearance

### Component Features by App Type

#### Special Buttons
- **E-commerce**: Purchase buttons (green, large, prominent)
- **SaaS/Landing**: CTA buttons (gradient, large, animated)
- **Other types**: Standard button set

#### Layout Patterns
- **E-commerce**: Wide grids for product display
- **Dashboard**: Dense grids for data visualization
- **Portfolio**: Spacious grids for image showcase
- **Blog**: Narrow, readable columns
- **Mobile**: Single column, touch-optimized

#### Typography Scale
- **Gaming/Creative**: Very large, bold headings
- **Dashboard/Admin**: Compact, functional text
- **Blog/News**: Readable, relaxed body text
- **Landing**: Large, attention-grabbing headings

## Usage

### In Settings Panel
1. Navigate to Settings
2. Select "App Type" dropdown
3. Choose your app type
4. Components automatically update to match the app type

### In Framework Indicator
1. Click the App Type dropdown in the bottom-right indicator
2. Select your app type
3. Live preview updates immediately

### Programmatic Usage
```typescript
import { getFrameworkStyles } from './utils/frameworkStyles';

const styles = getFrameworkStyles(
  'react',           // framework
  'tailwind',        // cssFramework
  'shadcn',          // componentLibrary
  'ecommerce'        // appType
);

// Use styles.button.primary, styles.card, etc.
// Special buttons available: styles.button.cta, styles.button.purchase
```

## Component Emphasis

Each app type defines which components should be emphasized:
- **E-commerce**: Cards, buttons, badges, images, pricing
- **Dashboard**: Tables, charts, cards, badges, progress
- **Portfolio**: Images, cards, navigation, animations
- **Blog**: Typography, images, quotes, navigation
- And more...

This helps guide the visual hierarchy and component prioritization for each app type.

## Benefits

1. **Context-Aware Design**: Components automatically adapt to the app's purpose
2. **Consistent Theming**: All components follow the same app-type aesthetic
3. **Optimized UX**: Each app type has UX patterns optimized for its use case
4. **Easy Switching**: Change app type to see how components adapt
5. **Comprehensive Coverage**: 22 app types covering most common use cases

## Future Enhancements

- Component visibility based on app type (show/hide irrelevant components)
- App-type-specific component variations
- Layout templates for each app type
- Animation presets per app type
- Color scheme suggestions per app type

