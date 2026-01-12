import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DesignSystem, AppSettings, DesignVersion } from '../types';
import { storage } from '../utils/storage';
import { defaultDesignSystem } from '../utils/defaultDesignSystem';
import { getVersionHistory, createVersion as createVersionUtil } from '../utils/designHistory';

interface DesignSystemContextType {
  currentDesignSystem: DesignSystem;
  designSystems: DesignSystem[];
  settings: AppSettings;
  updateSettings: (settings: AppSettings) => void;
  refreshDesignSystems: () => void;
  createVersion: (designSystem: DesignSystem, instruction?: string, mode?: 'manual' | 'semantic' | 'ai') => DesignVersion;
  getVersionHistory: (baseId: string) => DesignVersion[];
  applyVersion: (version: DesignVersion) => void;
}

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

export const useDesignSystem = () => {
  const context = useContext(DesignSystemContext);
  if (!context) {
    throw new Error('useDesignSystem must be used within a DesignSystemProvider');
  }
  return context;
};

interface DesignSystemProviderProps {
  children: ReactNode;
}

export const DesignSystemProvider: React.FC<DesignSystemProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(storage.getSettings());
  const [designSystems, setDesignSystems] = useState<DesignSystem[]>([]);
  const [currentDesignSystem, setCurrentDesignSystem] = useState<DesignSystem>(defaultDesignSystem);

  const loadDesignSystems = () => {
    const stored = storage.getDesignSystems();
    const hasDefault = stored.some(ds => ds.id === 'default');
    
    if (!hasDefault) {
      storage.saveDesignSystem(defaultDesignSystem);
      setDesignSystems([defaultDesignSystem, ...stored]);
    } else {
      setDesignSystems(stored);
    }
  };

  useEffect(() => {
    loadDesignSystems();
  }, []);

  useEffect(() => {
    const current = designSystems.find(ds => ds.id === settings.currentDesignSystem);
    if (current) {
      setCurrentDesignSystem(current);
      applyDesignSystem(current);
    } else if (designSystems.length > 0) {
      setCurrentDesignSystem(designSystems[0]);
      applyDesignSystem(designSystems[0]);
    }
  }, [settings.currentDesignSystem, designSystems]);

  const applyDesignSystem = (ds: DesignSystem) => {
    const root = document.documentElement;
    
    // Apply colors
    if (ds.colors) {
      Object.entries(ds.colors).forEach(([key, value]) => {
        const cssVar = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        
        // Convert hex to HSL for better CSS custom properties
        const hsl = hexToHSL(value);
        root.style.setProperty(`--${cssVar}`, hsl);
      });
    }

    // Apply border radius
    if (ds.borderRadius) {
      root.style.setProperty('--radius', ds.borderRadius.md);
    }

    // Apply typography
    if (ds.typography) {
      root.style.setProperty('--font-family', ds.typography.fontFamily);
      if (ds.typography.headingFamily) {
        root.style.setProperty('--heading-font-family', ds.typography.headingFamily);
      }
    }
  };

  const hexToHSL = (hex: string): string => {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Convert hex to RGB
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return `${h} ${s}% ${l}%`;
  };

  const updateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    storage.saveSettings(newSettings);
  };

  const refreshDesignSystems = () => {
    loadDesignSystems();
  };

  const createVersion = (
    designSystem: DesignSystem,
    instruction?: string,
    mode: 'manual' | 'semantic' | 'ai' = 'manual'
  ): DesignVersion => {
    return createVersionUtil(
      currentDesignSystem.id,
      designSystem,
      instruction,
      mode
    );
  };

  const getVersionHistoryForCurrent = (baseId: string): DesignVersion[] => {
    return getVersionHistory(baseId);
  };

  const applyVersion = (version: DesignVersion) => {
    // Save the version's design system as the current one
    storage.saveDesignSystem(version.designSystem);
    // Update settings to use this design system
    updateSettings({
      ...settings,
      currentDesignSystem: version.designSystem.id,
    });
    // Refresh to load the new design system
    refreshDesignSystems();
  };

  return (
    <DesignSystemContext.Provider
      value={{
        currentDesignSystem,
        designSystems,
        settings,
        updateSettings,
        refreshDesignSystems,
        createVersion,
        getVersionHistory: getVersionHistoryForCurrent,
        applyVersion,
      }}
    >
      {children}
    </DesignSystemContext.Provider>
  );
};

