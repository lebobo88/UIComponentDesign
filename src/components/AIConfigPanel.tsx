import React, { useState, useEffect } from 'react';
import { Key, CheckCircle, XCircle, Loader, AlertCircle } from 'lucide-react';
import { AIConfig } from '../types';
import { storage } from '../utils/storage';
import { testAIConnection } from '../utils/aiDesignIterator';

interface AIConfigPanelProps {
  onConfigChange?: (config: AIConfig) => void;
}

export const AIConfigPanel: React.FC<AIConfigPanelProps> = ({ onConfigChange }) => {
  const [config, setConfig] = useState<AIConfig>(storage.getAIConfig());
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    const saved = storage.getAIConfig();
    setConfig(saved);
  }, []);

  const handleConfigChange = (updates: Partial<AIConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    storage.saveAIConfig(newConfig);
    if (onConfigChange) {
      onConfigChange(newConfig);
    }
    // Clear test result when config changes
    setTestResult(null);
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    
    try {
      const success = await testAIConnection(config);
      setTestResult({
        success,
        message: success 
          ? 'Connection successful!' 
          : 'Connection failed. Please check your API key and configuration.',
      });
    } catch (error) {
      setTestResult({
        success: false,
        message: error instanceof Error ? error.message : 'Connection test failed',
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-3 p-3 border border-border rounded-lg bg-muted/30">
      <div className="flex items-center gap-2">
        <Key className="w-4 h-4 text-primary" />
        <h4 className="text-sm font-semibold">AI Configuration</h4>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={config.enabled}
            onChange={(e) => handleConfigChange({ enabled: e.target.checked })}
            className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring"
          />
          <span>Enable AI Iteration</span>
        </label>

        {config.enabled && (
          <>
            <div className="space-y-1.5">
              <label className="text-xs font-medium">Provider</label>
              <select
                value={config.provider || 'openai'}
                onChange={(e) => handleConfigChange({ provider: e.target.value as AIConfig['provider'] })}
                className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="custom">Custom API</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">API Key</label>
              <input
                type="password"
                value={config.apiKey || ''}
                onChange={(e) => handleConfigChange({ apiKey: e.target.value })}
                placeholder="Enter your API key"
                className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <p className="text-xs text-muted-foreground">
                API key takes precedence over environment variable
              </p>
            </div>

            {config.provider === 'custom' && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Custom Endpoint</label>
                <input
                  type="text"
                  value={config.endpoint || ''}
                  onChange={(e) => handleConfigChange({ endpoint: e.target.value })}
                  placeholder="https://api.example.com/iterate"
                  className="w-full px-2 py-1.5 text-xs border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            )}

            <button
              onClick={handleTestConnection}
              disabled={testing || !config.apiKey}
              className="w-full px-3 py-1.5 text-xs bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
            >
              {testing ? (
                <>
                  <Loader className="w-3 h-3 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <CheckCircle className="w-3 h-3" />
                  Test Connection
                </>
              )}
            </button>

            {testResult && (
              <div className={`flex items-start gap-2 p-2 rounded-md text-xs ${
                testResult.success 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {testResult.success ? (
                  <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}

            {!config.apiKey && (
              <div className="flex items-start gap-2 p-2 rounded-md bg-yellow-50 border border-yellow-200 text-yellow-800 text-xs">
                <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                <span>Please enter an API key to use AI iteration. Without it, the system will fall back to semantic iteration.</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

