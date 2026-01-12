import { DesignVersion, DesignSystem } from '../types';

const VERSIONS_KEY = 'design-versions';

/**
 * Save a design version
 */
export const saveVersion = (version: DesignVersion): void => {
  const versions = getVersions();
  const existingIndex = versions.findIndex(v => v.id === version.id);
  
  if (existingIndex >= 0) {
    versions[existingIndex] = version;
  } else {
    versions.push(version);
  }
  
  localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
};

/**
 * Get all versions for a specific design system (or all versions)
 */
export const getVersions = (baseId?: string): DesignVersion[] => {
  const stored = localStorage.getItem(VERSIONS_KEY);
  const allVersions: DesignVersion[] = stored ? JSON.parse(stored) : [];
  
  if (baseId) {
    return allVersions.filter(v => v.baseId === baseId);
  }
  
  return allVersions;
};

/**
 * Get a specific version by ID
 */
export const getVersion = (versionId: string): DesignVersion | undefined => {
  const versions = getVersions();
  return versions.find(v => v.id === versionId);
};

/**
 * Get version history for a design system (ordered by creation date)
 */
export const getVersionHistory = (baseId: string): DesignVersion[] => {
  const versions = getVersions(baseId);
  return versions.sort((a, b) => 
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
};

/**
 * Delete a version
 */
export const deleteVersion = (versionId: string): void => {
  const versions = getVersions().filter(v => v.id !== versionId);
  localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
};

/**
 * Delete all versions for a design system
 */
export const deleteVersionsForDesign = (baseId: string): void => {
  const versions = getVersions().filter(v => v.baseId !== baseId);
  localStorage.setItem(VERSIONS_KEY, JSON.stringify(versions));
};

/**
 * Get the latest version for a design system
 */
export const getLatestVersion = (baseId: string): DesignVersion | undefined => {
  const versions = getVersionHistory(baseId);
  return versions.length > 0 ? versions[versions.length - 1] : undefined;
};

/**
 * Create a new version from a design system
 */
export const createVersion = (
  baseId: string,
  designSystem: DesignSystem,
  instruction?: string,
  mode: 'manual' | 'semantic' | 'ai' = 'manual',
  parentVersionId?: string
): DesignVersion => {
  const version: DesignVersion = {
    id: `version-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    baseId,
    designSystem,
    instruction,
    mode,
    createdAt: new Date().toISOString(),
    parentVersionId,
  };
  
  saveVersion(version);
  return version;
};

