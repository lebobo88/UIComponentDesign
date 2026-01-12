import React, { useState, useEffect } from 'react';
import { RefreshCw, Sparkles, Wand2, History, Save } from 'lucide-react';
import { DesignSystem, IterationOptions, AIConfig } from '../types';
import { createVariation, generateVariations } from '../utils/designIterator';
import { iterateSemantic } from '../utils/semanticDesignIterator';
import { iterateWithAI } from '../utils/aiDesignIterator';
import { createVersion } from '../utils/designHistory';
import { storage } from '../utils/storage';
import { AIConfigPanel } from './AIConfigPanel';

interface DesignIteratorProps {
  currentDesign: DesignSystem;
  onVariationCreated: (variation: DesignSystem) => void;
  onApplyVariation: (variation: DesignSystem) => void;
}

type IterationMode = 'manual' | 'semantic' | 'auto' | 'ai';

export const DesignIterator: React.FC<DesignIteratorProps> = ({
  currentDesign,
  onVariationCreated,
  onApplyVariation,
}) => {
  const [mode, setMode] = useState<IterationMode>('semantic');
  const [instruction, setInstruction] = useState('');
  const [intensity, setIntensity] = useState(1.0);
  const [variations, setVariations] = useState<DesignSystem[]>([]);
  const [history, setHistory] = useState<DesignSystem[]>([currentDesign]);
  const [aiConfig, setAiConfig] = useState<AIConfig>(storage.getAIConfig());
  const [showAIConfig, setShowAIConfig] = useState(false);
  const [isIterating, setIsIterating] = useState(false);

  useEffect(() => {
    const saved = storage.getAIConfig();
    setAiConfig(saved);
  }, []);

  // Manual adjustment state
  const [manualAdjustments, setManualAdjustments] = useState<IterationOptions>({});

  const handleSemanticIterate = async () => {
    if (!instruction.trim()) return;
    
    setIsIterating(true);
    try {
      let variation: DesignSystem;
      
      if (mode === 'ai' && aiConfig.enabled && aiConfig.apiKey) {
        variation = await iterateWithAI(
          {
            currentDesign,
            instruction,
          },
          aiConfig
        );
      } else {
        variation = iterateSemantic(currentDesign, instruction, intensity);
      }
      
      setVariations([...variations, variation]);
      onVariationCreated(variation);
      setHistory([...history, variation]);
      
      // Save as version
      createVersion(
        currentDesign.id,
        variation,
        instruction,
        mode === 'ai' ? 'ai' : 'semantic'
      );
    } catch (error) {
      console.error('Iteration failed:', error);
    } finally {
      setIsIterating(false);
    }
  };

  const handleManualAdjust = (adjustments: IterationOptions) => {
    // Deep merge adjustments to preserve nested objects
    const newAdjustments: IterationOptions = {
      ...manualAdjustments,
      adjustColors: {
        ...manualAdjustments.adjustColors,
        ...adjustments.adjustColors,
        primary: {
          ...manualAdjustments.adjustColors?.primary,
          ...adjustments.adjustColors?.primary,
        },
      },
      adjustTypography: {
        ...manualAdjustments.adjustTypography,
        ...adjustments.adjustTypography,
      },
      adjustSpacing: {
        ...manualAdjustments.adjustSpacing,
        ...adjustments.adjustSpacing,
      },
      adjustBorderRadius: {
        ...manualAdjustments.adjustBorderRadius,
        ...adjustments.adjustBorderRadius,
      },
      adjustShadows: {
        ...manualAdjustments.adjustShadows,
        ...adjustments.adjustShadows,
      },
    };
    setManualAdjustments(newAdjustments);
  };

  const handleApplyManual = () => {
    if (Object.keys(manualAdjustments).length === 0) return;
    
    const variation = createVariation(currentDesign, manualAdjustments);
    setVariations([...variations, variation]);
    onVariationCreated(variation);
    setHistory([...history, variation]);
    
    // Save as version
    createVersion(
      currentDesign.id,
      variation,
      'Manual adjustments',
      'manual'
    );
    
    // Reset manual adjustments
    setManualAdjustments({});
  };

  const handleQuickVariations = () => {
    const generated = generateVariations(currentDesign, 5);
    setVariations([...variations, ...generated]);
    generated.forEach(v => {
      onVariationCreated(v);
      createVersion(currentDesign.id, v, 'Auto-generated variation', 'manual');
    });
  };

  const handleApplyVariation = (variation: DesignSystem) => {
    onApplyVariation(variation);
    setHistory([...history, variation]);
  };

  const handleSaveAsDesignSystem = (variation: DesignSystem) => {
    storage.saveDesignSystem(variation);
    onVariationCreated(variation);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold">Design Iterator</h3>
        </div>
        {mode === 'ai' && (
          <button
            onClick={() => setShowAIConfig(!showAIConfig)}
            className="text-xs px-2 py-1 border border-border rounded hover:bg-muted"
          >
            {showAIConfig ? 'Hide' : 'AI Config'}
          </button>
        )}
      </div>

      {/* AI Config Panel */}
      {showAIConfig && mode === 'ai' && (
        <AIConfigPanel onConfigChange={(config) => {
          setAiConfig(config);
          storage.saveAIConfig(config);
        }} />
      )}

      {/* Mode Selection */}
      <div className="flex gap-1.5">
        <button
          onClick={() => setMode('semantic')}
          className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${
            mode === 'semantic'
              ? 'bg-primary text-white'
              : 'border border-border hover:bg-muted'
          }`}
        >
          <Wand2 className="w-3 h-3 inline mr-1" />
          Semantic
        </button>
        <button
          onClick={() => setMode('manual')}
          className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${
            mode === 'manual'
              ? 'bg-primary text-white'
              : 'border border-border hover:bg-muted'
          }`}
        >
          Manual
        </button>
        <button
          onClick={() => setMode('auto')}
          className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${
            mode === 'auto'
              ? 'bg-primary text-white'
              : 'border border-border hover:bg-muted'
          }`}
        >
          <Sparkles className="w-3 h-3 inline mr-1" />
          Auto
        </button>
        <button
          onClick={() => setMode('ai')}
          className={`flex-1 px-2 py-1.5 text-xs rounded transition-colors ${
            mode === 'ai'
              ? 'bg-primary text-white'
              : 'border border-border hover:bg-muted'
          }`}
        >
          AI
        </button>
      </div>

      {/* Semantic Mode */}
      {mode === 'semantic' && (
        <div className="space-y-2">
          <div>
            <label className="text-xs font-medium">Describe your changes</label>
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="e.g., 'make it more professional', 'warmer colors'"
              className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="text-xs font-medium">Intensity: {intensity.toFixed(1)}x</label>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <button
            onClick={handleSemanticIterate}
            disabled={isIterating || !instruction.trim()}
            className="w-full px-3 py-1.5 text-xs bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isIterating ? 'Applying...' : 'Apply Changes'}
          </button>
        </div>
      )}

      {/* Manual Mode */}
      {mode === 'manual' && (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-medium">Contrast</label>
              <input
                type="range"
                min="-50"
                max="50"
                defaultValue="0"
                onChange={(e) => handleManualAdjust({ adjustColors: { contrast: Number(e.target.value) } })}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs font-medium">Brightness</label>
              <input
                type="range"
                min="-50"
                max="50"
                defaultValue="0"
                onChange={(e) => handleManualAdjust({ adjustColors: { brightness: Number(e.target.value) } })}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs font-medium">Typography Scale</label>
              <input
                type="range"
                min="0.8"
                max="1.2"
                step="0.05"
                defaultValue="1.0"
                onChange={(e) => handleManualAdjust({ adjustTypography: { scale: Number(e.target.value) } })}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs font-medium">Spacing</label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                defaultValue="1.0"
                onChange={(e) => handleManualAdjust({ adjustSpacing: { multiplier: Number(e.target.value) } })}
                className="w-full"
              />
            </div>
          </div>
          <button
            onClick={handleApplyManual}
            disabled={Object.keys(manualAdjustments).length === 0}
            className="w-full px-3 py-1.5 text-xs bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Apply Manual Changes
          </button>
        </div>
      )}

      {/* Auto Mode */}
      {mode === 'auto' && (
        <div>
          <button
            onClick={handleQuickVariations}
            className="w-full px-3 py-1.5 text-xs bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
          >
            Generate 5 Variations
          </button>
        </div>
      )}

      {/* AI Mode */}
      {mode === 'ai' && (
        <div className="space-y-2">
          {!aiConfig.enabled && (
            <div className="p-2 bg-yellow-50 border border-yellow-200 rounded-md text-xs text-yellow-800">
              AI mode requires configuration. Click "AI Config" to set up.
            </div>
          )}
          <div>
            <label className="text-xs font-medium">Describe your changes</label>
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="e.g., 'make it more professional', 'warmer colors'"
              className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button
            onClick={handleSemanticIterate}
            disabled={isIterating || !instruction.trim() || !aiConfig.enabled}
            className="w-full px-3 py-1.5 text-xs bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isIterating ? 'AI Processing...' : 'Apply AI Changes'}
          </button>
        </div>
      )}

      {/* Variations List */}
      {variations.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-medium">Generated Variations</h4>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {variations.map((variation) => (
              <div
                key={variation.id}
                className="flex items-center justify-between p-2 border border-border rounded-md bg-card text-xs"
              >
                <span className="truncate flex-1">{variation.name}</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleApplyVariation(variation)}
                    className="px-2 py-0.5 text-xs bg-primary text-white rounded hover:bg-primary/90"
                    title="Apply"
                  >
                    Apply
                  </button>
                  <button
                    onClick={() => handleSaveAsDesignSystem(variation)}
                    className="px-2 py-0.5 text-xs border border-border rounded hover:bg-muted"
                    title="Save as Design System"
                  >
                    <Save className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* History */}
      {history.length > 1 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <History className="w-3 h-3" />
            <h4 className="text-xs font-medium">History</h4>
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {history.map((design, index) => (
              <button
                key={design.id}
                onClick={() => handleApplyVariation(design)}
                className={`px-2 py-1 text-xs border rounded whitespace-nowrap transition-colors ${
                  index === 0
                    ? 'bg-primary text-white border-primary'
                    : 'border-border hover:bg-muted'
                }`}
              >
                {index === 0 ? 'Original' : `v${index}`}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

