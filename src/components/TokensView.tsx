import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useDesignSystem } from '../contexts/DesignSystemContext';

interface TokensViewProps {
  onNavClick?: (view: 'components' | 'tokens' | 'templates') => void;
  currentView?: 'components' | 'tokens' | 'templates';
}

export const TokensView: React.FC<TokensViewProps> = ({ onNavClick, currentView = 'tokens' }) => {
  const { currentDesignSystem } = useDesignSystem();
  const [copiedToken, setCopiedToken] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, tokenKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(tokenKey);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const TokenCard = ({ title, tokens, format }: { title: string; tokens: Record<string, string>; format?: 'color' | 'text' }) => {
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-semibold border-b border-border pb-2">{title}</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(tokens).map(([key, value]) => {
            const tokenKey = `${title}-${key}`;
            const isCopied = copiedToken === tokenKey;
            
            return (
              <div
                key={key}
                className="p-4 border border-border rounded-lg bg-card hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-sm font-mono font-semibold text-primary">{key}</code>
                      {format === 'color' && (
                        <div
                          className="w-6 h-6 rounded border border-border"
                          style={{ backgroundColor: value }}
                          title={value}
                        />
                      )}
                    </div>
                    <code className="text-xs font-mono text-muted-foreground break-all">{value}</code>
                  </div>
                  <button
                    onClick={() => copyToClipboard(value, tokenKey)}
                    className="p-1.5 hover:bg-muted rounded-md transition-colors"
                    title="Copy value"
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-bold text-primary">Design Tokens</h1>
            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => onNavClick?.('components')}
                className={`text-sm font-medium transition-colors ${
                  currentView === 'components'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                Components
              </button>
              <button
                onClick={() => onNavClick?.('tokens')}
                className={`text-sm font-medium transition-colors ${
                  currentView === 'tokens'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                Tokens
              </button>
              <button
                onClick={() => onNavClick?.('templates')}
                className={`text-sm font-medium transition-colors ${
                  currentView === 'templates'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                Templates
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-2">{currentDesignSystem.name}</h2>
          {currentDesignSystem.description && (
            <p className="text-muted-foreground">{currentDesignSystem.description}</p>
          )}
        </div>

        <div className="space-y-8">
          {/* Colors */}
          <TokenCard
            title="Colors"
            tokens={currentDesignSystem.colors as unknown as Record<string, string>}
            format="color"
          />

          {/* Typography */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b border-border pb-2">Typography</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3">Font Families</h4>
                  <div className="space-y-2">
                    <div className="p-3 border border-border rounded-lg bg-card">
                      <code className="text-xs font-mono text-muted-foreground">fontFamily</code>
                      <p className="mt-1 text-sm">{currentDesignSystem.typography.fontFamily}</p>
                    </div>
                    {currentDesignSystem.typography.headingFamily && (
                      <div className="p-3 border border-border rounded-lg bg-card">
                        <code className="text-xs font-mono text-muted-foreground">headingFamily</code>
                        <p className="mt-1 text-sm">{currentDesignSystem.typography.headingFamily}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-3">Font Sizes</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(currentDesignSystem.typography.sizes).map(([key, value]) => (
                      <div key={key} className="p-3 border border-border rounded-lg bg-card">
                        <code className="text-xs font-mono text-muted-foreground">{key}</code>
                        <p className="mt-1 text-sm font-mono">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Font Weights</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(currentDesignSystem.typography.weights).map(([key, value]) => (
                      <div key={key} className="p-3 border border-border rounded-lg bg-card">
                        <code className="text-xs font-mono text-muted-foreground">{key}</code>
                        <p className="mt-1 text-sm font-mono">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Spacing */}
          <TokenCard title="Spacing" tokens={currentDesignSystem.spacing as unknown as Record<string, string>} />

          {/* Border Radius */}
          <TokenCard title="Border Radius" tokens={currentDesignSystem.borderRadius as unknown as Record<string, string>} />

          {/* Shadows */}
          <TokenCard title="Shadows" tokens={currentDesignSystem.shadows as unknown as Record<string, string>} />

          {/* Export Section */}
          <div className="mt-8 p-6 border border-border rounded-lg bg-card">
            <h3 className="text-xl font-semibold mb-4">Export Tokens</h3>
            <p className="text-muted-foreground mb-4">
              Copy all tokens as JSON or export the complete design system.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const json = JSON.stringify(currentDesignSystem, null, 2);
                  copyToClipboard(json, 'export-json');
                }}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                {copiedToken === 'export-json' ? (
                  <>
                    <Check className="w-4 h-4 inline mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 inline mr-2" />
                    Copy All as JSON
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

