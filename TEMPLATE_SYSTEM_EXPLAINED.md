# Template System & Design Tokens Explained

## 🎨 What Are Design Tokens?

**Design tokens** are the **building blocks** of a design system. They're like variables that define the visual properties used throughout your UI.

Think of them as the "DNA" of your design:
- **Colors** → What colors to use
- **Spacing** → How much space between elements
- **Typography** → What fonts and sizes
- **Border Radius** → How rounded corners should be
- **Shadows** → How elements should be elevated

### Real-World Analogy

Imagine you're building a house:
- **Tokens** = The paint colors, tile sizes, door styles you choose
- **Components** = The actual rooms (kitchen, bathroom) built with those choices
- **Design System** = The complete blueprint with all your choices

## 📦 How the Template System Works

### 1. What is a "Template"?

A **template** (also called a "design system") is a **saved collection of design tokens** that defines how your entire UI looks.

Each template contains:
```typescript
{
  id: "unique-id",
  name: "My Design System",
  colors: { primary: "#3b82f6", ... },
  typography: { fontFamily: "Inter", ... },
  spacing: { sm: "0.5rem", ... },
  borderRadius: { md: "0.375rem", ... },
  shadows: { md: "0 4px 6px...", ... }
}
```

### 2. How Templates Are Stored

**Location:** Browser's `localStorage` (client-side only, no server needed)

**Storage Keys:**
- `design-systems` → Array of all saved templates
- `app-settings` → Current selections (which template is active)

**Persistence:**
- ✅ Survives browser refresh
- ✅ Survives browser restart
- ✅ Stays until you clear browser data
- ✅ No expiration date

### 3. Template Lifecycle

#### **Creating a Template**

**Method 1: Import from File**
```
1. Open Settings → Import Design System
2. Choose "File Upload"
3. Select JSON/CSV/MD/TXT/PDF file
4. System automatically parses and saves
5. Template appears in your list immediately
```

**Method 2: Paste Text**
```
1. Open Settings → Import Design System
2. Choose "Text/Prompt" tab
3. Paste your design tokens (JSON, CSV, or Markdown)
4. Click "Import Design System"
5. Template is saved and activated
```

**What Happens Behind the Scenes:**
```javascript
// 1. Parse the file/text
const parsedData = parseJSON(text); // or parseCSV, parseMarkdown

// 2. Create design system object
const newDesignSystem = {
  id: `custom-${Date.now()}`,  // Unique ID
  name: "My Custom Theme",
  ...defaultDesignSystem,      // Start with defaults
  ...parsedData,               // Override with your data
  createdAt: new Date().toISOString()
};

// 3. Save to localStorage
storage.saveDesignSystem(newDesignSystem);

// 4. Refresh the list
refreshDesignSystems();
```

#### **Switching Templates**

When you click on a template in Settings:
```javascript
// 1. Update settings
settings.currentDesignSystem = 'template-id';

// 2. Find the template
const template = designSystems.find(ds => ds.id === 'template-id');

// 3. Apply to page
applyDesignSystem(template);
```

**What "Apply" Does:**
```javascript
const applyDesignSystem = (ds) => {
  const root = document.documentElement;
  
  // Convert colors to CSS variables
  Object.entries(ds.colors).forEach(([key, value]) => {
    const cssVar = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    const hsl = hexToHSL(value);  // Convert #3b82f6 → "221 83% 53%"
    root.style.setProperty(`--${cssVar}`, hsl);
  });
  
  // Apply other tokens...
  root.style.setProperty('--radius', ds.borderRadius.md);
  root.style.setProperty('--font-family', ds.typography.fontFamily);
};
```

**Result:** All components update instantly because they use CSS custom properties!

#### **Deleting Templates**

```javascript
// 1. User clicks delete button
// 2. Confirm dialog appears
// 3. If confirmed:
storage.deleteDesignSystem(id);

// 4. If deleting active template:
if (settings.currentDesignSystem === id) {
  settings.currentDesignSystem = 'default';  // Switch to default
}
```

**Protection:** Default template cannot be deleted.

### 4. Template Structure

Each template follows this structure:

```typescript
interface DesignSystem {
  // Identity
  id: string;              // Unique identifier
  name: string;            // Display name
  description?: string;     // Optional description
  createdAt?: string;      // When created
  
  // Design Tokens (the actual values)
  colors: ColorPalette;    // All color values
  typography: Typography;  // Font settings
  spacing: SpacingScale;   // Space values
  borderRadius: BorderRadiusScale;  // Corner radius values
  shadows: ShadowScale;    // Shadow values
  components?: ComponentStyles;  // Optional component overrides
}
```

## 🎯 What Are Tokens Used For?

### 1. **Colors** - Visual Identity

**Purpose:** Define your brand colors and UI colors

**Example:**
```json
{
  "primary": "#3b82f6",      // Main brand color (buttons, links)
  "secondary": "#64748b",     // Secondary actions
  "accent": "#8b5cf6",        // Highlights, emphasis
  "background": "#ffffff",    // Page background
  "foreground": "#0f172a",   // Main text color
  "muted": "#f1f5f9",         // Subtle backgrounds
  "destructive": "#ef4444"    // Errors, delete actions
}
```

**How They're Used:**
- `primary` → Primary buttons, active states, links
- `secondary` → Secondary buttons
- `background` → Page and card backgrounds
- `foreground` → Text color
- `destructive` → Error messages, delete buttons

**Real Example:**
```jsx
// Button uses primary color
<button className="bg-primary text-white">
  Click Me
</button>

// CSS variable is set from token:
// --primary: 221 83% 53% (converted from #3b82f6)
```

### 2. **Typography** - Text Styling

**Purpose:** Define fonts, sizes, and weights

**Example:**
```json
{
  "fontFamily": "Inter, sans-serif",
  "headingFamily": "Inter, sans-serif",
  "sizes": {
    "xs": "0.75rem",    // 12px
    "sm": "0.875rem",   // 14px
    "base": "1rem",     // 16px
    "lg": "1.125rem",   // 18px
    "xl": "1.25rem",    // 20px
    "2xl": "1.5rem",    // 24px
    "3xl": "1.875rem",  // 30px
    "4xl": "2.25rem"    // 36px
  },
  "weights": {
    "normal": 400,
    "medium": 500,
    "semibold": 600,
    "bold": 700
  }
}
```

**How They're Used:**
- `fontFamily` → Applied to all text
- `sizes.xs` → Small text, captions
- `sizes.base` → Body text
- `sizes.4xl` → Large headings
- `weights.bold` → Headings, emphasis

### 3. **Spacing** - Layout & Gaps

**Purpose:** Consistent spacing between elements

**Example:**
```json
{
  "xs": "0.25rem",   // 4px  - Tiny gaps
  "sm": "0.5rem",    // 8px  - Small gaps
  "md": "1rem",      // 16px - Medium gaps (most common)
  "lg": "1.5rem",    // 24px - Large gaps
  "xl": "2rem",      // 32px - Extra large
  "2xl": "3rem",     // 48px - Huge gaps
  "3xl": "4rem"      // 64px - Massive gaps
}
```

**How They're Used:**
- Padding inside components
- Margins between components
- Gaps in grids and flex layouts
- Consistent rhythm throughout UI

**Real Example:**
```jsx
// Card with consistent spacing
<div className="p-md mb-lg">  // padding: 1rem, margin-bottom: 1.5rem
  <h2 className="mb-md">Title</h2>  // margin-bottom: 1rem
  <p className="mb-sm">Content</p>   // margin-bottom: 0.5rem
</div>
```

### 4. **Border Radius** - Corner Rounding

**Purpose:** Define how rounded corners should be

**Example:**
```json
{
  "sm": "0.25rem",   // 4px  - Slightly rounded
  "md": "0.375rem",  // 6px  - Medium rounded (default)
  "lg": "0.5rem",    // 8px  - More rounded
  "xl": "0.75rem",   // 12px - Very rounded
  "full": "9999px"   //      - Completely circular
}
```

**How They're Used:**
- Buttons, inputs, cards → `md` or `lg`
- Badges, pills → `full`
- Small elements → `sm`

### 5. **Shadows** - Depth & Elevation

**Purpose:** Create visual hierarchy and depth

**Example:**
```json
{
  "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
}
```

**How They're Used:**
- Cards → `md` or `lg` for elevation
- Modals → `xl` or `2xl` for prominence
- Hover states → `lg` for interaction feedback

## 🔄 How It All Works Together

### Step-by-Step Flow

**1. User Imports Template**
```
File Upload → Parser extracts tokens → Saved to localStorage
```

**2. User Selects Template**
```
Click template → Settings updated → applyDesignSystem() called
```

**3. Tokens Applied**
```
Design tokens → Converted to CSS variables → Applied to :root
```

**4. Components Update**
```
CSS variables change → All components using them update instantly
```

### Example: Changing Primary Color

**Before:**
```css
:root {
  --primary: 221 83% 53%;  /* Blue */
}
```

**User imports new template with:**
```json
{
  "colors": {
    "primary": "#10b981"  /* Green */
  }
}
```

**After:**
```css
:root {
  --primary: 160 84% 39%;  /* Green (converted) */
}
```

**Result:** All buttons, links, and primary-colored elements instantly turn green!

## 💡 Why Tokens Matter

### 1. **Consistency**
Instead of hardcoding colors everywhere:
```jsx
// ❌ Bad: Hardcoded
<button style={{background: '#3b82f6'}}>Click</button>
<button style={{background: '#3b82f6'}}>Submit</button>
<button style={{background: '#3b82f6'}}>Save</button>
```

You use tokens:
```jsx
// ✅ Good: Token-based
<button className="bg-primary">Click</button>
<button className="bg-primary">Submit</button>
<button className="bg-primary">Save</button>
```

**Benefit:** Change once, update everywhere!

### 2. **Theming**
Switch entire color scheme instantly:
- Light mode → Dark mode
- Brand A → Brand B
- Custom theme → Default theme

### 3. **Maintainability**
- Update spacing scale → All components adjust
- Change font family → All text updates
- Modify shadows → All elevations change

### 4. **Team Collaboration**
- Designers define tokens
- Developers use tokens
- Everyone stays in sync
- Easy to share and export

## 📊 Token Categories Summary

| Category | Purpose | Example Values | Used In |
|---------|---------|----------------|---------|
| **Colors** | Visual identity | `#3b82f6`, `#ef4444` | Buttons, text, backgrounds |
| **Typography** | Text styling | `"Inter"`, `"1rem"`, `600` | Headings, paragraphs |
| **Spacing** | Layout gaps | `"1rem"`, `"2rem"` | Padding, margins, gaps |
| **Border Radius** | Corner rounding | `"0.5rem"`, `"9999px"` | Buttons, cards, inputs |
| **Shadows** | Depth/elevation | `"0 4px 6px..."` | Cards, modals, hover states |

## 🎯 Real-World Example

### Scenario: Company Rebranding

**Before:**
- Primary color: Blue (`#3b82f6`)
- All buttons, links, badges are blue

**After Rebrand:**
1. Designer creates new template with green (`#10b981`)
2. Import template → All components turn green instantly
3. Export template → Share with development team
4. Team uses same tokens → Consistent across all projects

**Without Tokens:** Would need to find and replace color in hundreds of places
**With Tokens:** Change one value, everything updates

## 🔍 How to See It in Action

1. **Open the app** → See default blue theme
2. **Open Settings** → Import `examples/dark-mode.json`
3. **Watch** → Entire UI transforms to dark theme instantly
4. **Switch back** → Click "Default Design System"
5. **See** → Everything returns to original

**What's happening:**
- All color tokens changed
- CSS variables updated
- Components re-rendered with new values
- Instant visual transformation

## 📝 Key Takeaways

1. **Templates** = Saved collections of design tokens
2. **Tokens** = Reusable design values (colors, spacing, etc.)
3. **Storage** = Browser localStorage (persistent, client-side)
4. **Application** = Tokens → CSS variables → Components
5. **Benefit** = Change once, update everywhere instantly

## 🚀 Next Steps

- **Try it:** Import an example template
- **Experiment:** Create your own color palette
- **Export:** Share your template with team
- **Customize:** Modify tokens and see instant updates

---

**The template system makes it easy to:**
- ✅ Save multiple design themes
- ✅ Switch between them instantly
- ✅ Share with your team
- ✅ Maintain consistency
- ✅ Update globally with one change

**Design tokens are the foundation that makes all of this possible!** 🎨

