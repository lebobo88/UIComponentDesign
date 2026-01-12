# Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:5173`

## First Steps

### Exploring Components
- The app opens with the complete component showcase
- Scroll through to see every UI component in the design system
- All components are interactive and fully functional

### Switching Settings
1. Click the **Settings** icon (⚙️) in the top-right corner
2. You'll see three sections:
   - **Framework**: Choose React, Vue, Angular, Svelte, or Solid
   - **CSS Framework**: Select Tailwind, Bootstrap, Material, etc.
   - **Component Library**: Pick shadcn/ui, MUI, Ant Design, etc.

### Trying Example Design Systems

The `examples/` folder contains ready-to-use design systems:

#### Import Material Design:
1. Open Settings → Import Design System
2. Choose "File Upload"
3. Select `examples/material-design.json`
4. Watch all components update instantly!

#### Import Dark Mode:
1. Upload `examples/dark-mode.json`
2. See the entire UI transform to dark theme

#### Import from CSV:
1. Upload `examples/design-tokens.csv`
2. Design tokens are automatically parsed

#### Import from Markdown:
1. Upload `examples/design-system.md`
2. Markdown format is parsed into design tokens

### Creating Your Own Design System

#### Method 1: Upload a File
1. Settings → Import Design System → File Upload
2. Enter a name (e.g., "My Custom Theme")
3. Upload your JSON, CSV, MD, or TXT file
4. Done! Your design system is saved permanently

#### Method 2: Paste Text
1. Settings → Import Design System → Text/Prompt
2. Enter a name
3. Paste your design system data
4. Supports JSON, CSV, Markdown, or plain text
5. Click "Import Design System"

#### Example JSON to Paste:
```json
{
  "name": "Ocean Theme",
  "colors": {
    "primary": "#0ea5e9",
    "secondary": "#0284c7",
    "accent": "#06b6d4",
    "background": "#f0f9ff",
    "foreground": "#0c4a6e"
  }
}
```

#### Example CSV to Paste:
```csv
category,key,value
color,primary,#0ea5e9
color,secondary,#0284c7
color,accent,#06b6d4
```

### Managing Design Systems
- **Switch Systems**: Click any design system name in Settings
- **Export Current**: Click "Export Current" to download as JSON
- **Delete Custom**: Click X next to custom design systems
- **Note**: The default design system cannot be deleted

### What Gets Saved?
- ✅ All custom design systems (localStorage)
- ✅ Current framework/library selections
- ✅ Selected design system
- ✅ Persists across browser sessions

### Tips & Tricks

1. **Real-time Updates**: All component styles update instantly when you switch design systems

2. **Framework Labels**: The top bar shows your current selections (Framework, CSS, Library, Design System)

3. **Export & Share**: Export your design system and share the JSON with your team

4. **Multiple Formats**: Don't have JSON? CSV, Markdown, and plain text work too!

5. **Color Extraction**: Upload plain text with hex colors (#hexcode) and they'll be extracted automatically

## Common Use Cases

### For Designers
1. Create design tokens in CSV or Markdown
2. Upload to see them applied to all components
3. Export as JSON for developers

### For Developers
1. Import your existing design system JSON
2. See how components look with your tokens
3. Test different design systems quickly

### For Teams
1. Share design system JSON files
2. Everyone can import and preview
3. Consistent design language across projects

## Troubleshooting

### Components not updating?
- Try refreshing the page
- Check browser console for errors

### File upload not working?
- Ensure file is in correct format (JSON, CSV, MD, TXT)
- Check file size (should be < 1MB)
- Try Text/Prompt method instead

### Design system looks wrong?
- Verify your color values are valid hex codes
- Check CSV has correct headers: category,key,value
- Try one of the example files first

## Need Help?

Check the full README.md for detailed documentation!

