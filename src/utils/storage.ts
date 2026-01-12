import { DesignSystem, AppSettings, DesignVersion, AIConfig } from '../types';

const STORAGE_KEY = 'design-systems';
const SETTINGS_KEY = 'app-settings';
const VERSIONS_KEY = 'design-versions';
const AI_CONFIG_KEY = 'ai-config';

export const storage = {
  // Design Systems
  getDesignSystems(): DesignSystem[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  saveDesignSystem(designSystem: DesignSystem): void {
    const systems = this.getDesignSystems();
    const existingIndex = systems.findIndex(s => s.id === designSystem.id);
    
    if (existingIndex >= 0) {
      systems[existingIndex] = designSystem;
    } else {
      systems.push(designSystem);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(systems));
  },

  deleteDesignSystem(id: string): void {
    const systems = this.getDesignSystems().filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(systems));
  },

  getDesignSystemById(id: string): DesignSystem | undefined {
    return this.getDesignSystems().find(s => s.id === id);
  },

  // Settings
  getSettings(): AppSettings {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? JSON.parse(stored) : {
      framework: 'react',
      cssFramework: 'tailwind',
      componentLibrary: 'shadcn',
      appType: 'default',
      currentDesignSystem: 'default'
    } as AppSettings;
  },

  saveSettings(settings: AppSettings): void {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  // Versions
  saveVersion(version: DesignVersion): void {
    const versions = this.getVersions();
    const existingIndex = versions.findIndex(v => v.id === version.id);
    
    if (existingIndex >= 0) {
      versions[existingIndex] = version;
    } else {
      versions.push(version);
    }
    
    localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
  },

  getVersions(baseId?: string): DesignVersion[] {
    const stored = localStorage.getItem(VERSIONS_KEY);
    const allVersions: DesignVersion[] = stored ? JSON.parse(stored) : [];
    
    if (baseId) {
      return allVersions.filter(v => v.baseId === baseId);
    }
    
    return allVersions;
  },

  deleteVersion(versionId: string): void {
    const versions = this.getVersions().filter(v => v.id !== versionId);
    localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
  },

  // AI Config
  getAIConfig(): AIConfig {
    const stored = localStorage.getItem(AI_CONFIG_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Check environment variable as fallback
    const envKey = import.meta.env.VITE_AI_API_KEY;
    return {
      enabled: false,
      provider: 'openai',
      apiKey: envKey || undefined,
    };
  },

  saveAIConfig(config: AIConfig): void {
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
  },
};

