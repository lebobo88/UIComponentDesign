import React, { useState } from 'react';
import { Settings, Code, Palette } from 'lucide-react';
import { ComponentShowcase } from './components/ComponentShowcase';
import { TokensView } from './components/TokensView';
import { SettingsPanel } from './components/SettingsPanel';
import { FrameworkIndicator } from './components/FrameworkIndicator';
import { useDesignSystem } from './contexts/DesignSystemContext';

type View = 'components' | 'tokens' | 'templates';

function App() {
  const [currentView, setCurrentView] = useState<View>('components');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { settings, updateSettings, designSystems, refreshDesignSystems, currentDesignSystem } = useDesignSystem();

  // Handle navigation clicks
  const handleNavClick = (view: View) => {
    if (view === 'templates') {
      setSettingsOpen(true);
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Control Bar */}
      <div className="fixed top-0 right-0 z-40 flex gap-2 p-4">
        <div className="bg-card/95 backdrop-blur border border-border rounded-lg shadow-lg p-2 flex items-center gap-3">
          {/* Framework Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-md">
            <Code className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium capitalize">{settings.framework}</span>
          </div>
          
          {/* CSS Framework Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-md">
            <Palette className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">{settings.cssFramework}</span>
          </div>
          
          {/* Component Library Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/10 rounded-md">
            <span className="text-sm font-medium">{settings.componentLibrary}</span>
          </div>

          {/* Design System Name */}
          <div className="pl-2 border-l border-border">
            <span className="text-sm text-muted-foreground">Design: </span>
            <span className="text-sm font-semibold">{currentDesignSystem.name}</span>
          </div>
          
          {/* Settings Button */}
          <button
            onClick={() => setSettingsOpen(true)}
            className="p-2 hover:bg-muted rounded-md transition-colors"
            title="Open Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      {currentView === 'components' && (
        <ComponentShowcase onNavClick={handleNavClick} currentView={settingsOpen ? 'templates' : currentView} />
      )}
      {currentView === 'tokens' && (
        <TokensView onNavClick={handleNavClick} currentView={settingsOpen ? 'templates' : currentView} />
      )}

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onSettingsChange={updateSettings}
        designSystems={designSystems}
        onDesignSystemsChange={refreshDesignSystems}
      />

      {/* Framework Indicator - Shows current selections with dropdowns */}
      <FrameworkIndicator
        framework={settings.framework}
        cssFramework={settings.cssFramework}
        componentLibrary={settings.componentLibrary}
        onSettingsChange={updateSettings}
        currentSettings={settings}
      />
    </div>
  );
}

export default App;

