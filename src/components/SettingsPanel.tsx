import React, { useState } from 'react';
import { X, Upload, Download, Plus, Search, Sparkles } from 'lucide-react';
import { AppSettings, Framework, CSSFramework, ComponentLibrary, DesignSystem, AppType } from '../types';
import { storage } from '../utils/storage';
import { parseJSON, parseCSV, parseMarkdown, parsePlainText } from '../utils/parsers';
import { defaultDesignSystem } from '../utils/defaultDesignSystem';
import { templateMetadata, loadTemplate, getCategories } from '../utils/templateLoader';
import { TemplateGenerator } from './TemplateGenerator';
import { DesignIterator } from './DesignIterator';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
  designSystems: DesignSystem[];
  onDesignSystemsChange: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
  designSystems,
  onDesignSystemsChange,
}) => {
  const [uploadMode, setUploadMode] = useState<'file' | 'text'>('file');
  const [textInput, setTextInput] = useState('');
  const [designSystemName, setDesignSystemName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [templateSearch, setTemplateSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loadingTemplate, setLoadingTemplate] = useState<string | null>(null);
  const [showGenerator, setShowGenerator] = useState(false);
  const [showIterator, setShowIterator] = useState(false);

  const frameworks: { value: Framework; label: string }[] = [
    { value: 'react', label: 'React' },
    { value: 'nextjs', label: 'Next.js' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
    { value: 'solid', label: 'Solid' },
  ];

  const cssFrameworks: { value: CSSFramework; label: string }[] = [
    { value: 'tailwind', label: 'Tailwind CSS' },
    { value: 'bootstrap', label: 'Bootstrap' },
    { value: 'material', label: 'Material UI' },
    { value: 'chakra', label: 'Chakra UI' },
    { value: 'ant-design', label: 'Ant Design' },
    { value: 'custom', label: 'Custom CSS' },
  ];

  const componentLibraries: { value: ComponentLibrary; label: string }[] = [
    { value: 'shadcn', label: 'shadcn/ui' },
    { value: 'mui', label: 'Material UI' },
    { value: 'ant-design', label: 'Ant Design' },
    { value: 'chakra', label: 'Chakra UI' },
    { value: 'mantine', label: 'Mantine' },
    { value: 'threejs', label: 'Three.js' },
    { value: 'babylonjs', label: 'Babylon.js' },
    { value: 'custom', label: 'Custom' },
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const text = await file.text();
      const extension = file.name.split('.').pop()?.toLowerCase();
      
      let parsedData: Partial<DesignSystem> = {};

      switch (extension) {
        case 'json':
          parsedData = parseJSON(text);
          break;
        case 'csv':
          parsedData = await parseCSV(text);
          break;
        case 'md':
        case 'markdown':
          parsedData = parseMarkdown(text);
          break;
        case 'txt':
        case 'pdf':
          parsedData = parsePlainText(text);
          break;
        default:
          throw new Error('Unsupported file format');
      }

      const newDesignSystem: DesignSystem = {
        ...defaultDesignSystem,
        ...parsedData,
        id: `custom-${Date.now()}`,
        name: designSystemName || file.name.replace(/\.[^/.]+$/, ''),
        description: `Imported from ${file.name}`,
        createdAt: new Date().toISOString(),
      };

      storage.saveDesignSystem(newDesignSystem);
      onDesignSystemsChange();
      onSettingsChange({ ...settings, currentDesignSystem: newDesignSystem.id });
      setDesignSystemName('');
      alert('Design system imported successfully!');
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Failed to import design system: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setUploading(false);
    }
  };

  const handleTextImport = async () => {
    if (!textInput.trim()) return;

    setUploading(true);
    try {
      let parsedData: Partial<DesignSystem> = {};

      // Try to parse as JSON first
      try {
        parsedData = parseJSON(textInput);
      } catch {
        // If not JSON, try CSV
        try {
          parsedData = await parseCSV(textInput);
        } catch {
          // If not CSV, try Markdown
          try {
            parsedData = parseMarkdown(textInput);
          } catch {
            // Fallback to plain text
            parsedData = parsePlainText(textInput);
          }
        }
      }

      const newDesignSystem: DesignSystem = {
        ...defaultDesignSystem,
        ...parsedData,
        id: `custom-${Date.now()}`,
        name: designSystemName || 'Custom Design System',
        description: 'Imported from text input',
        createdAt: new Date().toISOString(),
      };

      storage.saveDesignSystem(newDesignSystem);
      onDesignSystemsChange();
      onSettingsChange({ ...settings, currentDesignSystem: newDesignSystem.id });
      setTextInput('');
      setDesignSystemName('');
      alert('Design system imported successfully!');
    } catch (error) {
      console.error('Import error:', error);
      alert(`Failed to import design system: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setUploading(false);
    }
  };

  const handleExport = () => {
    const currentSystem = designSystems.find(ds => ds.id === settings.currentDesignSystem);
    if (!currentSystem) return;

    const dataStr = JSON.stringify(currentSystem, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentSystem.name.replace(/\s+/g, '-').toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = (id: string) => {
    if (id === 'default') {
      alert('Cannot delete the default design system');
      return;
    }
    if (confirm('Are you sure you want to delete this design system?')) {
      storage.deleteDesignSystem(id);
      if (settings.currentDesignSystem === id) {
        onSettingsChange({ ...settings, currentDesignSystem: 'default' });
      }
      onDesignSystemsChange();
    }
  };

  const handleLoadTemplate = async (templateId: string) => {
    setLoadingTemplate(templateId);
    try {
      const template = await loadTemplate(templateId);
      if (template) {
        storage.saveDesignSystem(template);
        onDesignSystemsChange();
        onSettingsChange({ ...settings, currentDesignSystem: template.id });
        alert(`${template.name} loaded successfully!`);
      } else {
        alert('Failed to load template. Make sure the template file exists.');
      }
    } catch (error) {
      console.error('Error loading template:', error);
      alert('Failed to load template');
    } finally {
      setLoadingTemplate(null);
    }
  };

  const categories = ['All', ...getCategories()];
  const filteredTemplates = templateMetadata.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(templateSearch.toLowerCase()) ||
                         t.category.toLowerCase().includes(templateSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50" onClick={onClose}></div>
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-2xl bg-background border-l border-border shadow-xl overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between p-3 border-b border-border bg-background">
          <h2 className="text-lg font-bold">Settings & Templates</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-muted rounded-md transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Framework Selection */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">Framework</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {frameworks.map((framework) => (
                <button
                  key={framework.value}
                  onClick={() => onSettingsChange({ ...settings, framework: framework.value })}
                  className={`px-2 py-1.5 text-xs border rounded transition-colors ${
                    settings.framework === framework.value
                      ? 'border-primary bg-primary/10 font-medium'
                      : 'border-border hover:bg-muted'
                  }`}
                  title={framework.label}
                >
                  {framework.label}
                </button>
              ))}
            </div>
          </section>

          {/* CSS Framework Selection */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">CSS Framework</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {cssFrameworks.map((cssFramework) => (
                <button
                  key={cssFramework.value}
                  onClick={() => onSettingsChange({ ...settings, cssFramework: cssFramework.value })}
                  className={`px-2 py-1.5 text-xs border rounded transition-colors ${
                    settings.cssFramework === cssFramework.value
                      ? 'border-primary bg-primary/10 font-medium'
                      : 'border-border hover:bg-muted'
                  }`}
                  title={cssFramework.label}
                >
                  {cssFramework.label}
                </button>
              ))}
            </div>
          </section>

          {/* Component Library Selection */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">Component Library</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {componentLibraries.map((library) => (
                <button
                  key={library.value}
                  onClick={() => onSettingsChange({ ...settings, componentLibrary: library.value })}
                  className={`px-2 py-1.5 text-xs border rounded transition-colors ${
                    settings.componentLibrary === library.value
                      ? 'border-primary bg-primary/10 font-medium'
                      : 'border-border hover:bg-muted'
                  }`}
                  title={library.label}
                >
                  {library.label}
                </button>
              ))}
            </div>
          </section>

          {/* App Type Selection */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">App Type</h3>
            <select
              value={settings.appType || 'default'}
              onChange={(e) => onSettingsChange({ ...settings, appType: e.target.value as AppType })}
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
            <p className="text-xs text-muted-foreground">
              App type influences component styles, layouts, and visual treatments
            </p>
          </section>

          {/* Design Iterator */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Design Iterator</h3>
              <button
                onClick={() => setShowIterator(!showIterator)}
                className="px-2 py-1 text-xs border border-border rounded hover:bg-muted transition-colors"
              >
                {showIterator ? 'Hide' : 'Show'}
              </button>
            </div>
            {showIterator && (
              <div className="p-3 border border-border rounded-lg bg-muted/30">
                <DesignIterator
                  currentDesign={designSystems.find(ds => ds.id === settings.currentDesignSystem) || defaultDesignSystem}
                  onVariationCreated={() => {
                    // Variation is already saved as version, just refresh
                    onDesignSystemsChange();
                  }}
                  onApplyVariation={(variation) => {
                    // Save and apply the variation
                    storage.saveDesignSystem(variation);
                    onSettingsChange({ ...settings, currentDesignSystem: variation.id });
                    onDesignSystemsChange();
                  }}
                />
              </div>
            )}
          </section>

          {/* Design System Selection */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Design System</h3>
              <button
                onClick={handleExport}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs border border-border rounded hover:bg-muted transition-colors"
              >
                <Download className="w-3 h-3" />
                Export
              </button>
            </div>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {designSystems.map((ds) => (
                <div
                  key={ds.id}
                  className={`flex items-center justify-between p-2 border rounded transition-colors ${
                    settings.currentDesignSystem === ds.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  <button
                    onClick={() => onSettingsChange({ ...settings, currentDesignSystem: ds.id })}
                    className="flex-1 text-left min-w-0"
                  >
                    <div className="font-medium text-sm truncate">{ds.name}</div>
                    {ds.description && (
                      <div className="text-xs text-muted-foreground truncate">{ds.description}</div>
                    )}
                  </button>
                  {ds.id !== 'default' && (
                    <button
                      onClick={() => handleDelete(ds.id)}
                      className="p-2 text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* AI Template Generator */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-semibold">AI Template Generator</h3>
              </div>
              <button
                onClick={() => setShowGenerator(!showGenerator)}
                className="px-4 py-2 text-sm border border-border rounded-md hover:bg-muted transition-colors"
              >
                {showGenerator ? 'Hide' : 'Show Generator'}
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              Generate infinite unique design system templates using AI-powered algorithms. 
              Each generation creates a completely new template with harmonious colors, typography, and styling.
            </p>
            {showGenerator && (
              <div className="mt-4 p-4 border border-border rounded-lg bg-muted/30">
                <TemplateGenerator
                  onTemplateGenerated={(template) => {
                    onDesignSystemsChange();
                    setShowGenerator(false);
                    // Optionally apply the generated template
                    onSettingsChange({ ...settings, currentDesignSystem: template.id });
                  }}
                />
              </div>
            )}
          </section>

          {/* Template Browser - 100 Premium Templates */}
          <section className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">Premium Templates (100)</h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Browse and load from 100 professionally designed templates.
            </p>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search templates..."
                value={templateSearch}
                onChange={(e) => setTemplateSearch(e.target.value)}
                className="w-full pl-7 pr-2 py-1.5 text-xs border border-input rounded bg-background focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'border border-border hover:bg-muted'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Template Grid */}
            <div className="grid grid-cols-1 gap-1 max-h-96 overflow-y-auto">
              {filteredTemplates.map((template) => {
                const isLoaded = designSystems.some(ds => ds.id === template.id);
                const isLoading = loadingTemplate === template.id;
                
                return (
                  <div
                    key={template.id}
                    className="flex items-center justify-between p-1.5 border border-border rounded hover:bg-muted transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-xs truncate">{template.name}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {template.category}
                      </div>
                    </div>
                    <button
                      onClick={() => handleLoadTemplate(template.id)}
                      disabled={isLoading || isLoaded}
                      className={`px-2 py-1 text-xs rounded transition-colors ml-2 flex-shrink-0 ${
                        isLoaded
                          ? 'bg-green-100 text-green-700 cursor-not-allowed'
                          : isLoading
                          ? 'bg-muted text-muted-foreground cursor-not-allowed'
                          : 'bg-primary text-white hover:bg-primary/90'
                      }`}
                    >
                      {isLoaded ? '✓' : isLoading ? '...' : 'Load'}
                    </button>
                  </div>
                );
              })}
            </div>
            {filteredTemplates.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No templates found. Try a different search or category.
              </p>
            )}
          </section>

          {/* Import Design System */}
          <section className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Plus className="w-4 h-4" />
              <h3 className="text-sm font-semibold">Import Design System</h3>
            </div>

            <div className="flex gap-1.5 mb-2">
              <button
                onClick={() => setUploadMode('file')}
                className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${
                  uploadMode === 'file'
                    ? 'bg-primary text-white'
                    : 'border border-border hover:bg-muted'
                }`}
              >
                File Upload
              </button>
              <button
                onClick={() => setUploadMode('text')}
                className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${
                  uploadMode === 'text'
                    ? 'bg-primary text-white'
                    : 'border border-border hover:bg-muted'
                }`}
              >
                Text/Prompt
              </button>
            </div>

            <div className="space-y-2">
              <div>
                <label className="text-xs font-medium mb-1 block">Design System Name (optional)</label>
                <input
                  type="text"
                  value={designSystemName}
                  onChange={(e) => setDesignSystemName(e.target.value)}
                  placeholder="My Custom Design System"
                  className="w-full px-2 py-1.5 text-xs border border-input rounded bg-background focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>

              {uploadMode === 'file' ? (
                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Upload File (JSON, CSV, MD, TXT, PDF)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".json,.csv,.md,.markdown,.txt,.pdf"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="w-full px-2 py-1.5 text-xs border border-input rounded bg-background focus:outline-none focus:ring-1 focus:ring-ring file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-primary file:text-white hover:file:bg-primary/90 disabled:opacity-50"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supported: JSON, CSV, Markdown, Text
                  </p>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Paste Design System (JSON, CSV, Markdown, or Text)
                  </label>
                  <textarea
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder={`Paste your design system here:

JSON: Full design system object
CSV: category,key,value format
Markdown: Sections with key: value pairs
Text: Plain text with hex colors

Example CSV:
category,key,value
color,primary,#3b82f6
color,secondary,#64748b
spacing,md,1rem`}
                    rows={8}
                    disabled={uploading}
                    className="w-full px-2 py-1.5 text-xs border border-input rounded bg-background focus:outline-none focus:ring-1 focus:ring-ring resize-none font-mono disabled:opacity-50"
                  />
                  <button
                    onClick={handleTextImport}
                    disabled={!textInput.trim() || uploading}
                    className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs bg-primary text-white rounded hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Upload className="w-4 h-4" />
                    {uploading ? 'Importing...' : 'Import Design System'}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* CSV Format Guide */}
          <section className="p-4 border border-border rounded-lg bg-muted/50">
            <h4 className="font-semibold mb-2">CSV Format Example</h4>
            <pre className="text-xs font-mono bg-background p-3 rounded border border-border overflow-x-auto">
{`category,key,value
color,primary,#3b82f6
color,secondary,#64748b
color,accent,#8b5cf6
spacing,xs,0.25rem
spacing,sm,0.5rem
spacing,md,1rem
radius,sm,0.25rem
radius,md,0.375rem
shadow,sm,0 1px 2px 0 rgba(0,0,0,0.05)`}
            </pre>
          </section>
        </div>
      </div>
    </>
  );
};

