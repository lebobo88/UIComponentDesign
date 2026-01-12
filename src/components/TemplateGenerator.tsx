import React, { useState } from 'react';
import { Sparkles, Wand2, RefreshCw, Save, X } from 'lucide-react';
import { DesignSystem } from '../types';
import { generateTemplate, getAvailableMoods, getAvailableStyles } from '../utils/templateGenerator';
import { storage } from '../utils/storage';

interface TemplateGeneratorProps {
  onTemplateGenerated: (template: DesignSystem) => void;
  onClose?: () => void;
}

export const TemplateGenerator: React.FC<TemplateGeneratorProps> = ({
  onTemplateGenerated,
  onClose,
}) => {
  const [mood, setMood] = useState<string>('professional');
  const [style, setStyle] = useState<'modern' | 'classic' | 'playful' | 'elegant'>('modern');
  const [borderRadiusStyle, setBorderRadiusStyle] = useState<'sharp' | 'rounded' | 'very-rounded'>('rounded');
  const [shadowIntensity, setShadowIntensity] = useState<'subtle' | 'moderate' | 'dramatic'>('moderate');
  const [customName, setCustomName] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [generatedTemplate, setGeneratedTemplate] = useState<DesignSystem | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const moods = getAvailableMoods();
  const styles = getAvailableStyles();

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const template = generateTemplate({
        mood: mood as any,
        style,
        borderRadiusStyle,
        shadowIntensity,
        name: customName || undefined,
        description: customDescription || undefined,
      });
      setGeneratedTemplate(template);
      setIsGenerating(false);
    }, 300); // Small delay for UX
  };

  const handleSave = () => {
    if (!generatedTemplate) return;
    
    setIsSaving(true);
    storage.saveDesignSystem(generatedTemplate);
    onTemplateGenerated(generatedTemplate);
    setIsSaving(false);
    
    // Reset form
    setGeneratedTemplate(null);
    setCustomName('');
    setCustomDescription('');
  };

  const handleGenerateAndSave = () => {
    handleGenerate();
    setTimeout(() => {
      if (generatedTemplate) {
        handleSave();
      }
    }, 350);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Wand2 className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-semibold">AI Template Generator</h3>
      </div>
      
      <p className="text-sm text-muted-foreground">
        Generate infinite unique design system templates using AI-powered algorithms. 
        Each generation creates a completely new template with harmonious colors, typography, and styling.
      </p>

      {/* Generation Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mood Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Mood & Color Palette</label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value as any)}
            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {moods.map((m) => (
              <option key={m} value={m}>
                {m.charAt(0).toUpperCase() + m.slice(1).replace(/([A-Z])/g, ' $1').trim()}
              </option>
            ))}
          </select>
        </div>

        {/* Style Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Typography Style</label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value as any)}
            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {styles.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Border Radius Style */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Border Radius Style</label>
          <select
            value={borderRadiusStyle}
            onChange={(e) => setBorderRadiusStyle(e.target.value as any)}
            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="sharp">Sharp (Minimal)</option>
            <option value="rounded">Rounded (Balanced)</option>
            <option value="very-rounded">Very Rounded (Soft)</option>
          </select>
        </div>

        {/* Shadow Intensity */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Shadow Intensity</label>
          <select
            value={shadowIntensity}
            onChange={(e) => setShadowIntensity(e.target.value as any)}
            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="subtle">Subtle</option>
            <option value="moderate">Moderate</option>
            <option value="dramatic">Dramatic</option>
          </select>
        </div>
      </div>

      {/* Optional Custom Name & Description */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Custom Name (Optional)</label>
          <input
            type="text"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Leave empty for auto-generated name"
            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Custom Description (Optional)</label>
          <textarea
            value={customDescription}
            onChange={(e) => setCustomDescription(e.target.value)}
            placeholder="Leave empty for auto-generated description"
            rows={2}
            className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>
      </div>

      {/* Generated Template Preview */}
      {generatedTemplate && (
        <div className="p-4 border border-border rounded-lg bg-muted/50">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h4 className="font-semibold text-lg">{generatedTemplate.name}</h4>
              <p className="text-sm text-muted-foreground mt-1">
                {generatedTemplate.description}
              </p>
            </div>
            <button
              onClick={() => setGeneratedTemplate(null)}
              className="p-1 hover:bg-muted rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Color Preview */}
          <div className="flex gap-2 mt-3">
            <div
              className="w-12 h-12 rounded border border-border"
              style={{ backgroundColor: generatedTemplate.colors.primary }}
              title="Primary"
            />
            <div
              className="w-12 h-12 rounded border border-border"
              style={{ backgroundColor: generatedTemplate.colors.secondary }}
              title="Secondary"
            />
            <div
              className="w-12 h-12 rounded border border-border"
              style={{ backgroundColor: generatedTemplate.colors.accent }}
              title="Accent"
            />
            <div
              className="w-12 h-12 rounded border border-border"
              style={{ backgroundColor: generatedTemplate.colors.background }}
              title="Background"
            />
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Saving...' : 'Save Template'}
            </button>
            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-md hover:bg-muted transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Generate Another
            </button>
          </div>
        </div>
      )}

      {/* Generate Button */}
      <div className="flex gap-2">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-1 justify-center"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Template
            </>
          )}
        </button>
        
        {generatedTemplate && (
          <button
            onClick={handleGenerateAndSave}
            disabled={isGenerating || isSaving}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            Generate & Save
          </button>
        )}
      </div>

      <div className="text-xs text-muted-foreground pt-2 border-t border-border">
        <p>
          💡 <strong>Tip:</strong> Each generation creates a completely unique template. 
          Experiment with different combinations to find your perfect design system!
        </p>
      </div>
    </div>
  );
};

