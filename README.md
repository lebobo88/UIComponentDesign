# UI Component Design System Showcase

A comprehensive, interactive design system showcase built with Vite, React, TypeScript, and Tailwind CSS. This application displays every UI component that would exist in a modern design system and allows you to switch between different frameworks, CSS libraries, and design templates dynamically.

## Features

### 🎨 Comprehensive Component Library
- **Typography**: Headings, paragraphs, links, text styles
- **Buttons**: Primary, secondary, outline, ghost, destructive, icon buttons
- **Form Inputs**: Text, email, password, number, date, time, search, select, file, textarea
- **Selection Controls**: Checkboxes, radio buttons, switches
- **Sliders**: Range inputs with live values
- **Cards**: Various card styles with images, shadows, and interactions
- **Alerts**: Info, success, warning, error alerts
- **Badges & Tags**: Multiple badge styles and pill badges
- **Tabs**: Tab navigation with content panels
- **Accordion**: Collapsible content sections
- **Progress Bars**: Loading indicators, progress bars, spinners
- **Lists**: Unordered, ordered, and interactive lists
- **Tables**: Data tables with actions
- **Navigation**: Breadcrumbs, pagination
- **Modals & Dialogs**: Overlays and side drawers
- **Tooltips**: Hover tooltips
- **Avatars**: User avatars and avatar groups
- **Icons**: Comprehensive icon set via Lucide React

### 🔄 Multi-Framework Support
Switch between different frontend frameworks:
- React
- Vue
- Angular
- Svelte
- Solid

### 🎭 CSS Framework Switcher
Choose from multiple CSS frameworks:
- Tailwind CSS (default)
- Bootstrap
- Material UI
- Chakra UI
- Ant Design
- Custom CSS

### 📚 Component Library Options
Select from popular component libraries:
- shadcn/ui
- Material UI
- Ant Design
- Chakra UI
- Mantine
- Custom

### 📥 Design System Import/Export

#### Import Options:
1. **File Upload**: Upload design system files in multiple formats
   - JSON (full design system)
   - CSV (design tokens)
   - Markdown (structured tokens)
   - Plain text (basic extraction)
   - PDF (text extraction)

2. **Text/Prompt Input**: Paste design system data directly
   - Auto-detects format (JSON, CSV, Markdown, or plain text)
   - Intelligent parsing of design tokens

#### Export Options:
- Export current design system as JSON
- Reusable across projects

### 💾 Persistent Storage
- All custom design systems are saved to localStorage
- Design systems persist across browser sessions
- Delete custom design systems (default system is protected)
- Automatic loading of saved templates

### 🎯 Live Preview
- See all components update in real-time when switching design systems
- Dynamic CSS custom properties
- Smooth transitions between themes

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

### Viewing Components
1. Open the application
2. Scroll through the comprehensive component showcase
3. All design system components are displayed on a single dashboard

### Switching Frameworks/Libraries
1. Click the Settings icon in the top-right corner
2. Select your preferred Framework, CSS Framework, and Component Library
3. The selection is saved automatically

### Importing Design Systems

#### Via File Upload:
1. Click Settings → Import Design System
2. Choose "File Upload" tab
3. (Optional) Enter a name for your design system
4. Click "Choose File" and select your file
5. Supported formats: `.json`, `.csv`, `.md`, `.txt`, `.pdf`
6. Design system is automatically imported and applied

#### Via Text/Prompt:
1. Click Settings → Import Design System
2. Choose "Text/Prompt" tab
3. (Optional) Enter a name for your design system
4. Paste your design system data (JSON, CSV, Markdown, or plain text)
5. Click "Import Design System"

#### CSV Format Example:
```csv
category,key,value
color,primary,#3b82f6
color,secondary,#64748b
color,accent,#8b5cf6
spacing,xs,0.25rem
spacing,sm,0.5rem
spacing,md,1rem
radius,sm,0.25rem
radius,md,0.375rem
shadow,sm,0 1px 2px 0 rgba(0,0,0,0.05)
```

#### JSON Format Example:
```json
{
  "name": "My Design System",
  "colors": {
    "primary": "#3b82f6",
    "secondary": "#64748b",
    "accent": "#8b5cf6"
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem"
  }
}
```

### Exporting Design Systems
1. Open Settings
2. Click "Export Current" button
3. A JSON file is downloaded with your current design system

### Managing Design Systems
1. Open Settings → Design System section
2. Click on any design system to activate it
3. Click the X button to delete custom design systems
4. The default design system cannot be deleted

## Project Structure

```
UIComponentDesign/
├── src/
│   ├── components/
│   │   ├── ComponentShowcase.tsx    # Main component showcase
│   │   └── SettingsPanel.tsx        # Settings and import/export
│   ├── contexts/
│   │   └── DesignSystemContext.tsx  # Design system state management
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   ├── utils/
│   │   ├── defaultDesignSystem.ts   # Default design system
│   │   ├── parsers.ts               # File format parsers
│   │   └── storage.ts               # LocalStorage utilities
│   ├── App.tsx                      # Main app component
│   ├── main.tsx                     # App entry point
│   └── index.css                    # Global styles
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Technologies Used

- **Vite**: Lightning-fast build tool
- **React 18**: Latest React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **PapaParse**: CSV parsing
- **Markdown-It**: Markdown parsing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your own purposes.

