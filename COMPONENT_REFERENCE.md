# Component Reference Guide

This document provides a visual reference for all components in the showcase.

## 📋 Table of Contents

1. [Typography](#typography)
2. [Buttons](#buttons)
3. [Form Inputs](#form-inputs)
4. [Selection Controls](#selection-controls)
5. [Sliders](#sliders)
6. [Cards](#cards)
7. [Alerts & Notifications](#alerts--notifications)
8. [Badges & Tags](#badges--tags)
9. [Tabs](#tabs)
10. [Accordion](#accordion)
11. [Progress Indicators](#progress-indicators)
12. [Lists](#lists)
13. [Tables](#tables)
14. [Navigation](#navigation)
15. [Modals & Dialogs](#modals--dialogs)
16. [Tooltips](#tooltips)
17. [Avatars](#avatars)
18. [Dividers](#dividers)
19. [Icons](#icons)

---

## Typography

### Headings
**Purpose:** Display page and section titles in a clear hierarchy

**Variants:**
- H1 (4xl) - Page titles
- H2 (3xl) - Major sections
- H3 (2xl) - Subsections
- H4 (xl) - Sub-subsections
- H5 (lg) - Minor headings
- H6 (base) - Smallest headings

**Design Tokens Used:**
- `typography.sizes`
- `typography.weights.bold`
- `typography.headingFamily`

**Example:**
```html
<h1 className="text-4xl font-bold">Heading 1</h1>
<h2 className="text-3xl font-bold">Heading 2</h2>
```

### Paragraphs
**Purpose:** Display body text and content

**Variants:**
- Regular (base) - Standard body text
- Small (sm) - Secondary information
- Large (lg) - Emphasized content

**Design Tokens Used:**
- `typography.sizes`
- `typography.fontFamily`
- `colors.foreground`
- `colors.mutedForeground`

### Text Styles
**Purpose:** Emphasize or style inline text

**Variants:**
- Bold (`<strong>`)
- Italic (`<em>`)
- Underline (`<u>`)

### Links
**Purpose:** Clickable text navigation

**States:**
- Default - Primary color
- Hover - Underline
- Visited - (Browser default)

**Design Tokens Used:**
- `colors.primary`

---

## Buttons

### Primary Button
**Purpose:** Main call-to-action
**Style:** Solid background, high contrast
**Tokens:** `colors.primary`, `borderRadius.md`

### Secondary Button
**Purpose:** Alternative actions
**Style:** Solid background, secondary color
**Tokens:** `colors.secondary`, `borderRadius.md`

### Outline Button
**Purpose:** Secondary actions with less emphasis
**Style:** Border only, transparent background
**Tokens:** `colors.border`, `borderRadius.md`

### Ghost Button
**Purpose:** Subtle actions
**Style:** No border, transparent background
**Tokens:** `colors.muted` (hover), `borderRadius.md`

### Destructive Button
**Purpose:** Dangerous actions (delete, remove)
**Style:** Red/destructive color
**Tokens:** `colors.destructive`, `borderRadius.md`

### Button Sizes
- **Small:** `px-2 py-1 text-sm`
- **Medium (default):** `px-4 py-2`
- **Large:** `px-6 py-3 text-lg`

### Icon Buttons
**Variants:**
- With icon left
- With icon right
- Icon only (square)
- Icon only (circular)

### Button States
- **Default:** Normal appearance
- **Hover:** Slightly darker background
- **Disabled:** Reduced opacity, no pointer events

---

## Form Inputs

### Text Input
**Purpose:** Single-line text entry
**Type:** `<input type="text">`
**Tokens:** `colors.input`, `colors.ring`, `borderRadius.md`

### Email Input
**Purpose:** Email address entry with validation
**Type:** `<input type="email">`

### Password Input
**Purpose:** Masked password entry
**Type:** `<input type="password">`

### Number Input
**Purpose:** Numeric values
**Type:** `<input type="number">`

### Date Picker
**Purpose:** Date selection
**Type:** `<input type="date">`

### Time Picker
**Purpose:** Time selection
**Type:** `<input type="time">`

### Select Dropdown
**Purpose:** Choose from predefined options
**Type:** `<select>`

### File Upload
**Purpose:** File selection
**Type:** `<input type="file">`
**Custom Styling:** Styled file button

### Textarea
**Purpose:** Multi-line text entry
**Type:** `<textarea>`
**Features:** Resizable, rows configurable

### Search Input
**Purpose:** Search functionality
**Type:** `<input type="search">`
**Features:** Search icon on left

### Input States
- **Normal:** Default appearance
- **Focus:** Ring outline, primary color
- **Error:** Red border, error message
- **Disabled:** Reduced opacity

**Common Styles:**
```css
px-3 py-2
border border-input
rounded-md
focus:outline-none
focus:ring-2
focus:ring-ring
```

---

## Selection Controls

### Checkboxes
**Purpose:** Multiple selection
**Type:** `<input type="checkbox">`
**States:** Unchecked, Checked, Disabled
**Tokens:** `colors.primary`, `colors.ring`

### Radio Buttons
**Purpose:** Single selection from group
**Type:** `<input type="radio">`
**States:** Unselected, Selected, Disabled
**Tokens:** `colors.primary`, `colors.ring`

### Toggle Switches
**Purpose:** On/off binary choice
**Type:** Custom component (button-based)
**States:** Off, On, Disabled
**Tokens:** `colors.primary`, `colors.muted`, `borderRadius.full`

**Implementation:**
```jsx
<button className="w-11 h-6 rounded-full bg-primary">
  <span className="w-4 h-4 rounded-full bg-white translate-x-6" />
</button>
```

---

## Sliders

### Range Slider
**Purpose:** Select numeric value from range
**Type:** `<input type="range">`
**Features:** Live value display
**Tokens:** `colors.primary`, `colors.muted`, `borderRadius.lg`

### Disabled Slider
**Purpose:** Display-only range value
**State:** Non-interactive

---

## Cards

### Basic Card
**Purpose:** Content container
**Style:** Border, padding
**Tokens:** `colors.border`, `borderRadius.lg`, `spacing.md`

### Shadow Card
**Purpose:** Elevated container
**Style:** Border + shadow
**Tokens:** `shadows.md`

### Interactive Card
**Purpose:** Clickable card
**Style:** Hover shadow transition
**Tokens:** `shadows.lg` (hover)

### Image Card
**Purpose:** Card with header image
**Structure:**
- Image header
- Content body
- Optional footer with actions

### Profile Card
**Purpose:** User information display
**Structure:**
- Avatar (circular)
- Name and title
- Description

### Featured Card
**Purpose:** Highlighted content
**Style:** Colored border
**Tokens:** `colors.primary` (border)

---

## Alerts & Notifications

### Info Alert
**Purpose:** General information
**Icon:** Info icon
**Color:** Blue/primary
**Tokens:** `colors.primary`

### Success Alert
**Purpose:** Successful operations
**Icon:** CheckCircle
**Color:** Green
**Style:** Green background/border

### Warning Alert
**Purpose:** Important warnings
**Icon:** AlertCircle
**Color:** Yellow/orange
**Style:** Yellow background/border

### Error Alert
**Purpose:** Error messages
**Icon:** XCircle
**Color:** Red/destructive
**Tokens:** `colors.destructive`

**Common Structure:**
```jsx
<div className="flex items-start gap-3 p-4 rounded-lg">
  <Icon className="w-5 h-5" />
  <div className="flex-1">
    <h4 className="font-semibold">Title</h4>
    <p className="text-sm">Message</p>
  </div>
  <button><X className="w-4 h-4" /></button>
</div>
```

---

## Badges & Tags

### Colored Badges
**Variants:**
- Primary (blue)
- Secondary (gray)
- Accent (purple)
- Success (green)
- Warning (yellow)
- Error (red)

**Style:** `px-3 py-1 rounded-md text-sm font-medium`

### Outline Badge
**Style:** Border only, transparent background
**Tokens:** `colors.border`

### Muted Badge
**Style:** Subtle background
**Tokens:** `colors.muted`, `colors.mutedForeground`

### Pill Badge
**Style:** Fully rounded edges
**Tokens:** `borderRadius.full`

### Icon Badge
**Features:** Icon + text
**Structure:** Flex container with icon

### Removable Tag
**Features:** Close/remove button
**Structure:** Badge + X button

---

## Tabs

### Tab Navigation
**Purpose:** Switch between content sections
**Style:** Underline indicator for active tab
**Tokens:** `colors.primary` (active), `colors.border`

**States:**
- **Active:** Primary color, bottom border
- **Inactive:** Muted color
- **Hover:** Darker color

**Structure:**
```jsx
<div className="flex border-b">
  <button className="px-4 py-2 border-b-2 border-primary">
    Active Tab
  </button>
</div>
<div className="p-4">Content</div>
```

---

## Accordion

### Collapsible Sections
**Purpose:** Expandable content areas
**Features:**
- Click header to toggle
- Animated expand/collapse
- Multiple items can be open
- Chevron rotation indicator

**Structure:**
```jsx
<div className="border rounded-lg">
  <button className="flex justify-between p-4">
    Title
    <ChevronDown className="rotate-180-when-open" />
  </button>
  {open && <div className="p-4">Content</div>}
</div>
```

**Tokens:** `colors.border`, `borderRadius.lg`, `colors.muted`

---

## Progress Indicators

### Progress Bar
**Purpose:** Show completion percentage
**Style:** Filled bar within container
**Variants:**
- Default (primary)
- Success (green)
- Warning (yellow)
- Error (red)
- Striped (with gradient pattern)

**Structure:**
```jsx
<div className="w-full h-2 bg-muted rounded-full">
  <div className="h-full bg-primary rounded-full" style={{width: '60%'}} />
</div>
```

### Loading Spinner
**Purpose:** Indicate loading state
**Style:** Rotating circular border
**Sizes:** Small (w-6), Medium (w-8), Large (w-12)

**Implementation:**
```css
.spinner {
  border: 4px solid muted;
  border-top-color: primary;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
```

---

## Lists

### Unordered List
**Purpose:** Bullet-point items
**Style:** Disc bullets, indented
**Type:** `<ul>`

### Ordered List
**Purpose:** Numbered items
**Style:** Decimal numbers, indented
**Type:** `<ol>`

### Interactive List
**Purpose:** Clickable list items
**Features:**
- Icon on left
- Title and description
- Chevron on right
- Hover background

**Structure:**
```jsx
<div className="border rounded-lg divide-y">
  {items.map(item => (
    <div className="flex items-center justify-between p-3 hover:bg-muted">
      <div className="flex items-center gap-3">
        <Icon />
        <div>
          <p className="font-medium">Title</p>
          <p className="text-sm text-muted-foreground">Description</p>
        </div>
      </div>
      <ChevronRight />
    </div>
  ))}
</div>
```

---

## Tables

### Data Table
**Purpose:** Display tabular data
**Features:**
- Header row (bold, background)
- Data rows (striped option)
- Row hover effects
- Action buttons (edit, delete)
- Status badges inline

**Structure:**
```jsx
<table className="w-full">
  <thead className="bg-muted">
    <tr>
      <th className="px-4 py-3 text-left">Column</th>
    </tr>
  </thead>
  <tbody className="divide-y">
    <tr className="hover:bg-muted/50">
      <td className="px-4 py-3">Data</td>
    </tr>
  </tbody>
</table>
```

**Tokens:** `colors.muted`, `colors.border`

---

## Navigation

### Header/Navbar
**Purpose:** Main site navigation
**Features:**
- Sticky positioning
- Logo/title on left
- Navigation links center
- Action buttons right
- Backdrop blur

**Tokens:** `colors.background`, `colors.border`

### Breadcrumbs
**Purpose:** Show current location in hierarchy
**Structure:** Home > Category > Current
**Separator:** ChevronRight icon

### Pagination
**Purpose:** Navigate between pages
**Features:**
- Previous/Next buttons
- Page number buttons
- Active page highlighted

**Structure:**
```jsx
<div className="flex gap-2">
  <button>Previous</button>
  <button className="bg-primary">1</button>
  <button>2</button>
  <button>Next</button>
</div>
```

---

## Modals & Dialogs

### Modal Dialog
**Purpose:** Overlay focus for important actions
**Features:**
- Centered on screen
- Backdrop overlay (semi-transparent black)
- Header with title and close
- Content area
- Footer with actions

**Structure:**
```jsx
<div className="fixed inset-0 flex items-center justify-center bg-black/50">
  <div className="bg-background rounded-lg max-w-md w-full">
    <div className="p-6 border-b">Title</div>
    <div className="p-6">Content</div>
    <div className="p-6 flex justify-end gap-3">
      <button>Cancel</button>
      <button>Confirm</button>
    </div>
  </div>
</div>
```

### Drawer
**Purpose:** Slide-in panel
**Features:**
- Slides from right edge
- Full height
- Backdrop overlay
- Header with close button

**Tokens:** `colors.background`, `colors.border`, `shadows.xl`

---

## Tooltips

### Hover Tooltip
**Purpose:** Show additional info on hover
**Features:**
- Appears on mouse enter
- Positioned above element
- Arrow pointing to trigger
- Dark background, light text

**Implementation:**
```jsx
<div className="relative">
  <button onMouseEnter={show}>Hover me</button>
  {visible && (
    <div className="absolute bottom-full px-3 py-2 bg-foreground text-background rounded-md">
      Tooltip text
      <div className="arrow" />
    </div>
  )}
</div>
```

---

## Avatars

### Text Avatar
**Purpose:** User representation with initials
**Style:** Circular, colored background, centered text
**Sizes:** 40px, 48px, 56px, 64px

**Implementation:**
```jsx
<div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
  AB
</div>
```

### Avatar Variants
- Single color
- Gradient background
- Multiple sizes

### Avatar Group
**Purpose:** Show multiple users
**Features:**
- Overlapping avatars
- Spacing (-space-x-2)
- White border separation
- "+N" counter for overflow

**Tokens:** `colors.primary`, `colors.secondary`, `colors.accent`, `borderRadius.full`

---

## Dividers

### Horizontal Divider
**Purpose:** Separate sections
**Style:** Thin horizontal line
**Tokens:** `colors.border`

**Variants:**
- Standard (1px, border color)
- Thick (2px)
- Colored (primary color)

### Divider with Text
**Purpose:** Section separator with label
**Style:** Line - Text - Line
**Structure:**
```jsx
<div className="flex items-center gap-4">
  <div className="flex-1 h-px bg-border" />
  <span>OR</span>
  <div className="flex-1 h-px bg-border" />
</div>
```

---

## Icons

### Icon Library
**Library:** Lucide React
**Count:** 20+ commonly used icons
**Size:** Configurable (default: 24px)

**Icons Included:**
- Home, FileText, Image, Mail
- Calendar, Clock, Download, Upload
- Star, Heart, Trash2, Edit
- Check, X, Play, Pause
- Volume2, Sun, Moon, Zap
- TrendingUp, Search, Bell, Settings
- User, Menu, ChevronDown, ChevronRight

**Usage:**
```jsx
import { Icon } from 'lucide-react';
<Icon className="w-6 h-6" />
```

---

## Design Token Application

### How Components Use Tokens

**Colors:**
- `primary` → Primary buttons, active states, links
- `secondary` → Secondary buttons
- `accent` → Accent badges, highlights
- `background` → Page background, card backgrounds
- `foreground` → Text color
- `muted` → Subtle backgrounds, disabled states
- `border` → Borders, dividers
- `destructive` → Delete buttons, error alerts

**Typography:**
- `fontFamily` → Body text
- `headingFamily` → Headings
- `sizes` → All text sizing
- `weights` → Text emphasis

**Spacing:**
- `xs-3xl` → Padding, margins, gaps

**Border Radius:**
- `sm-xl` → Button, input, card corners
- `full` → Circular elements (avatars, badges)

**Shadows:**
- `sm-2xl` → Card elevation, dropdown shadows

---

## Responsive Behavior

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Responsive Patterns
- **Grid Layouts:** 1 column (mobile) → 2-3 columns (desktop)
- **Navigation:** Drawer menu (mobile) → Horizontal nav (desktop)
- **Cards:** Stacked (mobile) → Grid (desktop)
- **Forms:** Full width (mobile) → 2-column (desktop)

---

## Accessibility Features

### Keyboard Navigation
- Tab through interactive elements
- Enter/Space to activate buttons
- Arrow keys in select/radio groups

### Screen Readers
- Semantic HTML (button, input, etc.)
- Labels on form inputs
- ARIA labels where needed

### Focus States
- Visible focus ring (ring-2)
- High contrast focus indicators
- Logical tab order

### Color Contrast
- WCAG AA compliant
- Sufficient text contrast
- Interactive element contrast

---

## Component State Summary

### All Components Support
✅ Default state
✅ Hover state (where applicable)
✅ Focus state (interactive elements)
✅ Disabled state (where applicable)
✅ Active state (selections, toggles)
✅ Error state (forms)

### Animation & Transitions
✅ Smooth color transitions (150ms)
✅ Transform transitions (buttons, switches)
✅ Height transitions (accordion)
✅ Opacity transitions (modals)

---

## Usage Tips

1. **Consistent Spacing:** Use spacing tokens (xs-3xl) for all gaps
2. **Color Hierarchy:** Primary > Secondary > Muted
3. **Typography Scale:** Follow size hierarchy (xs-4xl)
4. **Interactive Feedback:** Always show hover/focus states
5. **Disabled States:** Reduce opacity to 50%
6. **Loading States:** Use spinners or progress bars
7. **Error Handling:** Red color, descriptive messages
8. **Success Feedback:** Green color, confirmation message

---

## Component Combinations

### Common Patterns

**Form Group:**
```
Label + Input + Error Message
```

**Action Card:**
```
Card + Header + Content + Button
```

**User Profile:**
```
Avatar + Name + Description + Actions
```

**Data Row:**
```
Icon + Title + Subtitle + Badge + Actions
```

**Alert Dialog:**
```
Modal + Alert + Buttons
```

---

This component reference provides a comprehensive guide to all components in the design system showcase. Each component is designed to work harmoniously with the design tokens and can be easily themed by switching design systems.

