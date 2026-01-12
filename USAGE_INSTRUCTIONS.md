# Usage Instructions

## Getting Started

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React 18.3.1
- TypeScript 5.6.2
- Vite 5.4.9
- Tailwind CSS 3.4.14
- Lucide React (icons)
- PapaParse (CSV parsing)
- Markdown-It (Markdown parsing)

### Step 2: Start the Development Server
```bash
npm run dev
```

The app will start at `http://localhost:5173`

## Understanding the Interface

### Top Control Bar
Located in the top-right corner, displays:
- **Framework Badge** (blue) - Current frontend framework
- **CSS Framework Badge** (purple) - Current CSS framework
- **Component Library Badge** (gray) - Current component library
- **Design System Name** - Currently active design system
- **Settings Button** (⚙️) - Opens settings panel

### Main Showcase Area
Scrollable area displaying all UI components organized into sections:
1. Typography
2. Buttons
3. Form Inputs
4. Selection Controls
5. Sliders
6. Cards
7. Alerts & Notifications
8. Badges & Tags
9. Tabs
10. Accordion
11. Progress Indicators
12. Lists
13. Tables
14. Breadcrumbs
15. Pagination
16. Tooltips & Popovers
17. Modals & Dialogs
18. Avatars
19. Dividers
20. Icons

## Working with Settings

### Opening Settings
Click the **Settings** icon (⚙️) in the top-right corner.

### Settings Panel Sections

#### 1. Framework Selection
Choose your frontend framework:
- **React** - Default, fully implemented
- **Vue** - Selector available for future implementation
- **Angular** - Selector available for future implementation
- **Svelte** - Selector available for future implementation
- **Solid** - Selector available for future implementation

**How to Select:**
- Click on any framework card
- Selected framework will be highlighted with blue border
- Selection is saved automatically

#### 2. CSS Framework Selection
Choose your CSS framework:
- **Tailwind CSS** - Default, fully implemented
- **Bootstrap** - Selector available
- **Material UI** - Selector available
- **Chakra UI** - Selector available
- **Ant Design** - Selector available
- **Custom CSS** - Selector available

#### 3. Component Library Selection
Choose your component library:
- **shadcn/ui** - Default
- **Material UI** - Available
- **Ant Design** - Available
- **Chakra UI** - Available
- **Mantine** - Available
- **Custom** - Available

#### 4. Design System Management

**Viewing Design Systems:**
- All saved design systems are listed
- Currently active system has blue border
- Default system cannot be deleted

**Switching Design Systems:**
1. Click on any design system card
2. All components update instantly
3. Selection is saved automatically

**Exporting Current Design System:**
1. Click "Export Current" button
2. JSON file downloads automatically
3. File is named after the design system
4. Share with your team or save for backup

**Deleting Custom Design Systems:**
1. Click X button next to the design system
2. Confirm deletion
3. Cannot delete the default system
4. If deleting active system, switches to default

## Importing Design Systems

### Method 1: File Upload

**Supported Formats:**
- `.json` - Full design system objects
- `.csv` - Design tokens (category, key, value)
- `.md` or `.markdown` - Markdown with token lists
- `.txt` - Plain text (extracts hex colors)
- `.pdf` - PDF (text extraction)

**Steps:**
1. Open Settings → Import Design System
2. Click "File Upload" tab
3. (Optional) Enter a custom name in "Design System Name" field
4. Click "Choose File" button
5. Select your file
6. Design system imports automatically
7. All components update with new design
8. System is saved permanently to localStorage

**Example Files to Try:**
- `examples/material-design.json` - Google Material Design
- `examples/dark-mode.json` - Dark theme
- `examples/design-tokens.csv` - CSV format
- `examples/design-system.md` - Markdown format

### Method 2: Text/Prompt Input

**Supported Formats:**
- JSON objects
- CSV text
- Markdown text
- Plain text with hex colors

**Steps:**
1. Open Settings → Import Design System
2. Click "Text/Prompt" tab
3. (Optional) Enter a custom name
4. Paste your design system data in the textarea
5. Format is detected automatically
6. Click "Import Design System" button
7. System imports and applies
8. Saved permanently

**JSON Example:**
```json
{
  "name": "My Theme",
  "colors": {
    "primary": "#3b82f6",
    "secondary": "#64748b",
    "accent": "#8b5cf6"
  },
  "spacing": {
    "sm": "0.5rem",
    "md": "1rem"
  }
}
```

**CSV Example:**
```csv
category,key,value
color,primary,#3b82f6
color,secondary,#64748b
spacing,sm,0.5rem
spacing,md,1rem
```

**Markdown Example:**
```markdown
## Colors
- primary: #3b82f6
- secondary: #64748b

## Spacing
- sm: 0.5rem
- md: 1rem
```

## Understanding Design System Structure

### Required Fields
- `id` - Unique identifier (auto-generated)
- `name` - Display name
- `colors` - Color tokens
- `typography` - Font settings
- `spacing` - Spacing scale
- `borderRadius` - Border radius scale
- `shadows` - Shadow scale

### Color Tokens
```typescript
{
  primary: "#3b82f6",           // Main brand color
  secondary: "#64748b",         // Secondary actions
  accent: "#8b5cf6",           // Accent/highlights
  background: "#ffffff",        // Page background
  foreground: "#0f172a",       // Main text
  muted: "#f1f5f9",           // Subtle backgrounds
  mutedForeground: "#64748b",  // Secondary text
  border: "#e2e8f0",          // Borders
  input: "#e2e8f0",           // Input borders
  ring: "#3b82f6",            // Focus rings
  destructive: "#ef4444",      // Errors/delete
  destructiveForeground: "#ffffff"
}
```

### Typography Tokens
```typescript
{
  fontFamily: "Inter, sans-serif",
  headingFamily: "Inter, sans-serif",
  sizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem"
  },
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  }
}
```

### Spacing Scale
```typescript
{
  xs: "0.25rem",   // 4px
  sm: "0.5rem",    // 8px
  md: "1rem",      // 16px
  lg: "1.5rem",    // 24px
  xl: "2rem",      // 32px
  "2xl": "3rem",   // 48px
  "3xl": "4rem"    // 64px
}
```

### Border Radius Scale
```typescript
{
  sm: "0.25rem",   // 4px
  md: "0.375rem",  // 6px
  lg: "0.5rem",    // 8px
  xl: "0.75rem",   // 12px
  full: "9999px"   // Circular
}
```

### Shadow Scale
```typescript
{
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
}
```

## CSV Format Details

### Required Headers
```csv
category,key,value
```

### Supported Categories
- `color` or `colors` - Color tokens
- `spacing` - Spacing tokens
- `radius` or `borderradius` - Border radius tokens
- `shadow` or `shadows` - Shadow tokens

### Example CSV
```csv
category,key,value
color,primary,#3b82f6
color,secondary,#64748b
color,accent,#8b5cf6
color,background,#ffffff
color,foreground,#0f172a
spacing,xs,0.25rem
spacing,sm,0.5rem
spacing,md,1rem
radius,sm,0.25rem
radius,md,0.375rem
shadow,sm,0 1px 2px 0 rgba(0 0 0 / 0.05)
```

## Tips & Best Practices

### Creating Design Systems

1. **Start with Colors**
   - Define primary, secondary, accent first
   - Ensure good contrast ratios
   - Test on all component types

2. **Use Consistent Spacing**
   - Stick to your spacing scale
   - Don't use arbitrary values
   - Maintain vertical rhythm

3. **Typography Hierarchy**
   - Clear difference between heading levels
   - Readable base font size (16px minimum)
   - Appropriate line heights

4. **Test Thoroughly**
   - Check all components after importing
   - Test light and dark variants
   - Verify accessibility

### Sharing with Team

1. **Export as JSON**
   - Most portable format
   - Includes all tokens
   - Easy version control

2. **Document Your Tokens**
   - Add descriptions to README
   - Explain color usage
   - Note special considerations

3. **Create CSV for Designers**
   - Easy to edit in Excel/Sheets
   - Designer-friendly format
   - Quick updates

### Performance Tips

1. **Keep Files Small**
   - Only include necessary tokens
   - Remove unused properties
   - Minimize file size

2. **Use Browser Storage**
   - Systems persist automatically
   - No server needed
   - Fast loading

## Troubleshooting

### Import Fails

**Problem:** File won't import
**Solutions:**
- Check file format is supported
- Verify JSON is valid (use JSONLint)
- Ensure CSV has correct headers
- Try Text/Prompt method instead

### Colors Look Wrong

**Problem:** Colors don't apply correctly
**Solutions:**
- Use hex format (#rrggbb)
- Check color names match spec
- Try exporting default system to see structure
- Refresh page after import

### Components Don't Update

**Problem:** Design system changed but components stayed same
**Solutions:**
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors
- Clear localStorage and restart
- Try different design system

### Design System Deleted Accidentally

**Problem:** Deleted wrong design system
**Solutions:**
- Re-import from source file
- Check if you have exported backup
- Default system is always available
- Create new from scratch

## Keyboard Shortcuts

- **Open Settings:** Click gear icon (no keyboard shortcut yet)
- **Close Modals:** Click X or backdrop
- **Scroll Components:** Mouse wheel or trackpad

## Data & Privacy

- **All data stored locally** - No server communication
- **No tracking** - No analytics or cookies
- **Full control** - Delete anytime
- **Export available** - Take your data anywhere

## Building for Production

### Build Command
```bash
npm run build
```

Outputs optimized production build to `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

Test production build locally before deployment.

### Deploy
Upload `dist/` folder contents to any static hosting:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Cloudflare Pages

## Advanced Usage

### Programmatic Access

Design systems are stored in localStorage:

```javascript
// Get all design systems
const systems = JSON.parse(localStorage.getItem('design-systems') || '[]');

// Get settings
const settings = JSON.parse(localStorage.getItem('app-settings') || '{}');

// Add design system programmatically
const newSystem = { /* design system object */ };
systems.push(newSystem);
localStorage.setItem('design-systems', JSON.stringify(systems));
```

### Custom Modifications

Edit source files to customize:
- `src/utils/defaultDesignSystem.ts` - Change default design
- `src/types/index.ts` - Add new token types
- `src/components/ComponentShowcase.tsx` - Add more components
- `src/utils/parsers.ts` - Support new file formats

## Getting Help

1. Check README.md for documentation
2. Review FEATURES.md for capabilities list
3. Look at example files in `examples/`
4. Check browser console for errors
5. Review this usage guide

## Next Steps

1. Try importing example design systems
2. Create your own design system
3. Export and share with team
4. Integrate with your projects
5. Customize for your needs

Happy designing! 🎨

