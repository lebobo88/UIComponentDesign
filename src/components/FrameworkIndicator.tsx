import React from 'react';
import { Framework, CSSFramework, ComponentLibrary, AppSettings, AppType } from '../types';
import { Code, Palette, Package } from 'lucide-react';

interface FrameworkIndicatorProps {
  framework: Framework;
  cssFramework: CSSFramework;
  componentLibrary: ComponentLibrary;
  onSettingsChange: (settings: AppSettings) => void;
  currentSettings: AppSettings;
}

const frameworkInfo: Record<Framework, { icon: string; color: string; description: string }> = {
  react: { icon: '⚛️', color: 'text-blue-500', description: 'React - Component-based UI library' },
  nextjs: { icon: '▲', color: 'text-black', description: 'Next.js - React framework with SSR and routing' },
  vue: { icon: '🟢', color: 'text-green-500', description: 'Vue - Progressive JavaScript framework' },
  angular: { icon: '🔴', color: 'text-red-500', description: 'Angular - TypeScript-based framework' },
  svelte: { icon: '🟠', color: 'text-orange-500', description: 'Svelte - Compile-time framework' },
  solid: { icon: '🔵', color: 'text-cyan-500', description: 'Solid - Reactive UI library' },
};

const cssFrameworkInfo: Record<CSSFramework, { description: string }> = {
  tailwind: { description: 'Utility-first CSS framework' },
  bootstrap: { description: 'Popular CSS framework with components' },
  material: { description: 'Material Design CSS framework' },
  chakra: { description: 'Modular and accessible component library' },
  'ant-design': { description: 'Enterprise-class UI design language' },
  custom: { description: 'Custom CSS styling' },
};

const componentLibraryInfo: Record<ComponentLibrary, { description: string }> = {
  shadcn: { description: 'Beautifully designed components built with Radix UI' },
  mui: { description: 'Material-UI React component library' },
  'ant-design': { description: 'Ant Design React component library' },
  chakra: { description: 'Chakra UI component library' },
  mantine: { description: 'Mantine React components library' },
  threejs: { description: 'Three.js - 3D graphics library for WebGL' },
  babylonjs: { description: 'Babylon.js - Powerful 3D engine and framework' },
  custom: { description: 'Custom component library' },
};

const frameworks: Framework[] = ['react', 'nextjs', 'vue', 'angular', 'svelte', 'solid'];
const cssFrameworks: CSSFramework[] = ['tailwind', 'bootstrap', 'material', 'chakra', 'ant-design', 'custom'];
const componentLibraries: ComponentLibrary[] = ['shadcn', 'mui', 'ant-design', 'chakra', 'mantine', 'threejs', 'babylonjs', 'custom'];

export const FrameworkIndicator: React.FC<FrameworkIndicatorProps> = ({
  framework,
  cssFramework,
  componentLibrary,
  onSettingsChange,
  currentSettings,
}) => {
  const frameworkData = frameworkInfo[framework];
  const cssData = cssFrameworkInfo[cssFramework];
  const libData = componentLibraryInfo[componentLibrary];

  const handleFrameworkChange = (newFramework: Framework) => {
    onSettingsChange({
      ...currentSettings,
      framework: newFramework,
    });
  };

  const handleCSSFrameworkChange = (newCSSFramework: CSSFramework) => {
    onSettingsChange({
      ...currentSettings,
      cssFramework: newCSSFramework,
    });
  };

  const handleComponentLibraryChange = (newComponentLibrary: ComponentLibrary) => {
    onSettingsChange({
      ...currentSettings,
      componentLibrary: newComponentLibrary,
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 bg-card/95 backdrop-blur border border-border rounded-lg shadow-lg p-3 max-w-xs text-xs">
      <div className="space-y-2">
        {/* Framework Dropdown */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Code className="w-3 h-3 text-primary flex-shrink-0" />
            <span className="font-medium text-xs">Framework:</span>
          </div>
          <select
            value={framework}
            onChange={(e) => handleFrameworkChange(e.target.value as Framework)}
            className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            {frameworks.map((fw) => (
              <option key={fw} value={fw}>
                {frameworkInfo[fw].icon} {fw === 'nextjs' ? 'Next.js' : fw.charAt(0).toUpperCase() + fw.slice(1)}
              </option>
            ))}
          </select>
          <div className="text-muted-foreground pl-4 text-xs leading-tight">
            {frameworkData.description}
          </div>
        </div>
        
        {/* CSS Framework Dropdown */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Palette className="w-3 h-3 text-accent flex-shrink-0" />
            <span className="font-medium text-xs">CSS:</span>
          </div>
          <select
            value={cssFramework}
            onChange={(e) => handleCSSFrameworkChange(e.target.value as CSSFramework)}
            className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            {cssFrameworks.map((css) => (
              <option key={css} value={css}>
                {css === 'ant-design' ? 'Ant Design' : css.charAt(0).toUpperCase() + css.slice(1)}
              </option>
            ))}
          </select>
          <div className="text-muted-foreground pl-4 text-xs leading-tight">
            {cssData.description}
          </div>
        </div>
        
        {/* Component Library Dropdown */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Package className="w-3 h-3 text-secondary flex-shrink-0" />
            <span className="font-medium text-xs">Components:</span>
          </div>
          <select
            value={componentLibrary}
            onChange={(e) => handleComponentLibraryChange(e.target.value as ComponentLibrary)}
            className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            {componentLibraries.map((lib) => (
              <option key={lib} value={lib}>
                {lib === 'ant-design' ? 'Ant Design' : lib === 'shadcn' ? 'shadcn/ui' : lib === 'threejs' ? 'Three.js' : lib === 'babylonjs' ? 'Babylon.js' : lib.charAt(0).toUpperCase() + lib.slice(1)}
              </option>
            ))}
          </select>
          <div className="text-muted-foreground pl-4 text-xs leading-tight">
            {libData.description}
          </div>
        </div>

        {/* App Type Dropdown */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-xs">App Type:</span>
          </div>
          <select
            value={currentSettings.appType || 'default'}
            onChange={(e) => onSettingsChange({ ...currentSettings, appType: e.target.value as AppType })}
            className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
          >
            <option value="default">Default</option>
            <option value="ecommerce">E-commerce</option>
            <option value="saas">SaaS</option>
            <option value="dashboard">Dashboard</option>
            <option value="portfolio">Portfolio</option>
            <option value="blog">Blog</option>
            <option value="social">Social Media</option>
            <option value="gaming">Gaming</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
            <option value="education">Education</option>
            <option value="realestate">Real Estate</option>
            <option value="food">Food & Restaurant</option>
            <option value="travel">Travel</option>
            <option value="landing">Landing Page</option>
            <option value="admin">Admin Panel</option>
            <option value="mobile">Mobile App</option>
            <option value="enterprise">Enterprise</option>
            <option value="creative">Creative</option>
            <option value="news">News & Media</option>
            <option value="music">Music</option>
            <option value="fitness">Fitness</option>
          </select>
        </div>
      </div>
    </div>
  );
};

