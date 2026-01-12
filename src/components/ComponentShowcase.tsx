import React, { useState } from 'react';
import {
  Menu, X, Search, Bell, Settings, User, Home, FileText, Image, Mail,
  Calendar, Clock, Download, Upload, Star, Heart, Trash2, Edit, Check,
  AlertCircle, Info, CheckCircle, XCircle, ChevronDown, ChevronRight,
  Plus, Minus, Play, Pause, Volume2, Sun, Moon, Zap, TrendingUp
} from 'lucide-react';
import { useDesignSystem } from '../contexts/DesignSystemContext';
import { getFrameworkStyles } from '../utils/frameworkStyles';

interface ComponentShowcaseProps {
  onNavClick?: (view: 'components' | 'tokens' | 'templates') => void;
  currentView?: 'components' | 'tokens' | 'templates';
}

export const ComponentShowcase: React.FC<ComponentShowcaseProps> = ({ onNavClick, currentView = 'components' }) => {
  const { settings } = useDesignSystem();
  const styles = getFrameworkStyles(settings.framework, settings.cssFramework, settings.componentLibrary, settings.appType);
  const [checkboxState, setCheckboxState] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [switchState, setSwitchState] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [accordionOpen, setAccordionOpen] = useState<string[]>(['item1']);
  const [tabValue, setTabValue] = useState('tab1');
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const toggleAccordion = (item: string) => {
    setAccordionOpen(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header/Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-bold text-primary">Design System</h1>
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
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-md transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-muted rounded-md transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-muted rounded-md transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className={styles.layout?.container || "container mx-auto px-4 py-6"}>
        <div className={styles.layout?.grid || "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"}>
          
          {/* Typography & Text Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Typography & Text</h3>
            <div className="space-y-3">
              <div>
                <h1 className={styles.typography?.heading || "text-2xl font-bold"}>Heading 1</h1>
                <h2 className={styles.typography?.heading || "text-xl font-bold"}>Heading 2</h2>
                <h3 className={styles.typography?.heading || "text-lg font-bold"}>Heading 3</h3>
                <h4 className={styles.typography?.heading || "text-base font-semibold"}>Heading 4</h4>
              </div>
              <div className="space-y-1.5 text-sm">
                <p>Regular paragraph with <strong>bold</strong>, <em>italic</em>, and <u>underline</u>.</p>
                <p className="text-muted-foreground">Muted text</p>
                <a href="#" className="text-primary hover:underline">Link example</a>
              </div>
            </div>
          </div>

          {/* Buttons & Icons Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Buttons & Icons</h3>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <button className={styles.button.primary}>Primary</button>
                <button className={styles.button.secondary}>Secondary</button>
                <button className={styles.button.outline}>Outline</button>
                <button className={styles.button.ghost}>Ghost</button>
                <button className={styles.button.destructive}>Delete</button>
                {styles.button.cta && (
                  <button className={styles.button.cta}>CTA Button</button>
                )}
                {styles.button.purchase && (
                  <button className={styles.button.purchase}>Purchase</button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button className={`${styles.button.primary} text-xs px-2 py-1`}>Small</button>
                <button className={`${styles.button.primary} text-base px-4 py-2`}>Default</button>
                <button className={`${styles.button.primary} text-lg px-5 py-2.5`}>Large</button>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className={`${styles.button.primary} inline-flex items-center gap-1.5 text-sm`}>
                  <Download className="w-3.5 h-3.5" />
                  Icon Left
                </button>
                <button className={`${styles.button.primary} inline-flex items-center gap-1.5 text-sm`}>
                  Icon Right
                  <Upload className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="flex flex-wrap gap-3">
                  <Home className="w-5 h-5" />
                  <Search className="w-5 h-5" />
                  <Star className="w-5 h-5" />
                  <Heart className="w-5 h-5" />
                  <Download className="w-5 h-5" />
                  <Upload className="w-5 h-5" />
                  <Edit className="w-5 h-5" />
                  <Trash2 className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Form Inputs Card */}
          <div className={`${styles.card} lg:col-span-1`}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Form Inputs</h3>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Text Input</label>
                <input type="text" placeholder="Enter text..." className={styles.input} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Email</label>
                <input type="email" placeholder="email@example.com" className={styles.input} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Password</label>
                <input type="password" placeholder="••••••••" className={styles.input} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Select</label>
                <select className={styles.input + " cursor-pointer"}>
                  <option>Option 1</option>
                  <option>Option 2</option>
                  <option>Option 3</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Textarea</label>
                <textarea rows={3} placeholder="Enter message..." className={styles.input} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="search" placeholder="Search..." className={`${styles.input} pl-8`} />
                </div>
              </div>
            </div>
          </div>

          {/* Selection Controls Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Selection Controls</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Checkboxes</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="checkbox" checked={checkboxState} onChange={(e) => setCheckboxState(e.target.checked)} className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring" />
                    <span>Checkbox Option</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="checkbox" className="w-4 h-4 rounded border-input text-primary focus:ring-2 focus:ring-ring" />
                    <span>Another Option</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm opacity-50">
                    <input type="checkbox" disabled className="w-4 h-4 rounded border-input" />
                    <span>Disabled</span>
                  </label>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Radio Buttons</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="radio" name="radio-group" value="option1" checked={radioValue === 'option1'} onChange={(e) => setRadioValue(e.target.value)} className="w-4 h-4 border-input text-primary focus:ring-2 focus:ring-ring" />
                    <span>Option 1</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="radio" name="radio-group" value="option2" checked={radioValue === 'option2'} onChange={(e) => setRadioValue(e.target.value)} className="w-4 h-4 border-input text-primary focus:ring-2 focus:ring-ring" />
                    <span>Option 2</span>
                  </label>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Switch</h4>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <div className={`relative w-11 h-6 rounded-full transition-colors ${switchState ? 'bg-primary' : 'bg-muted'}`}>
                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${switchState ? 'translate-x-5' : ''}`}></div>
                  </div>
                  <span>Toggle Switch</span>
                </label>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Slider</h4>
                <input type="range" min="0" max="100" value={sliderValue} onChange={(e) => setSliderValue(Number(e.target.value))} className="w-full" />
                <p className="text-xs text-muted-foreground mt-1">Value: {sliderValue}</p>
              </div>
            </div>
          </div>

          {/* Alerts & Badges Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Alerts & Badges</h3>
            <div className="space-y-3">
              <div className={`p-3 rounded-lg border border-border bg-muted flex items-start gap-2`}>
                <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">Info alert message</div>
              </div>
              <div className={`p-3 rounded-lg border border-success/20 bg-success/10 flex items-start gap-2`}>
                <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                <div className="text-sm text-success">Success message</div>
              </div>
              <div className={`p-3 rounded-lg border border-destructive/20 bg-destructive/10 flex items-start gap-2`}>
                <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                <div className="text-sm text-destructive">Error message</div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                <span className={styles.badge}>Badge</span>
                <span className={`${styles.badge} bg-secondary/10 text-secondary`}>Secondary</span>
                <span className={`${styles.badge} bg-success/10 text-success`}>Success</span>
                <span className={`${styles.badge} bg-destructive/10 text-destructive`}>Error</span>
              </div>
            </div>
          </div>

          {/* Navigation Components Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Navigation</h3>
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-2">Tabs</h4>
                <div className="flex gap-1 border-b border-border">
                  <button onClick={() => setTabValue('tab1')} className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${tabValue === 'tab1' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
                    Tab 1
                  </button>
                  <button onClick={() => setTabValue('tab2')} className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${tabValue === 'tab2' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
                    Tab 2
                  </button>
                  <button onClick={() => setTabValue('tab3')} className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${tabValue === 'tab3' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
                    Tab 3
                  </button>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Accordion</h4>
                <div className="space-y-1">
                  <button onClick={() => toggleAccordion('item1')} className="w-full flex items-center justify-between p-2 hover:bg-muted rounded text-sm">
                    <span>Accordion Item 1</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${accordionOpen.includes('item1') ? 'rotate-180' : ''}`} />
                  </button>
                  {accordionOpen.includes('item1') && (
                    <div className="p-2 text-sm text-muted-foreground">Accordion content goes here</div>
                  )}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Breadcrumbs</h4>
                <nav className="flex items-center gap-1 text-sm">
                  <a href="#" className="text-muted-foreground hover:text-foreground">Home</a>
                  <ChevronRight className="w-3 h-3 text-muted-foreground" />
                  <a href="#" className="text-muted-foreground hover:text-foreground">Category</a>
                  <ChevronRight className="w-3 h-3 text-muted-foreground" />
                  <span className="text-foreground">Current</span>
                </nav>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Pagination</h4>
                <div className="flex items-center gap-1">
                  <button className="px-2 py-1 text-sm border border-border rounded hover:bg-muted">Prev</button>
                  <button className="px-2 py-1 text-sm bg-primary text-white rounded">1</button>
                  <button className="px-2 py-1 text-sm border border-border rounded hover:bg-muted">2</button>
                  <button className="px-2 py-1 text-sm border border-border rounded hover:bg-muted">3</button>
                  <button className="px-2 py-1 text-sm border border-border rounded hover:bg-muted">Next</button>
                </div>
              </div>
            </div>
          </div>

          {/* Progress & Status Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Progress & Status</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Progress</span>
                  <span>60%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>Loading</span>
                  <span>30%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm">Loading...</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm">Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-destructive" />
                <span className="text-sm">Failed</span>
              </div>
            </div>
          </div>

          {/* Data Display Card */}
          <div className={`${styles.card} lg:col-span-2`}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Data Display</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Card Examples</h4>
                <div className="space-y-2">
                  <div className="p-3 border border-border rounded bg-card">
                    <h5 className="font-medium text-sm mb-1">Basic Card</h5>
                    <p className="text-xs text-muted-foreground">Card description</p>
                  </div>
                  <div className="p-3 border border-border rounded bg-card shadow-sm">
                    <h5 className="font-medium text-sm mb-1">Card with Shadow</h5>
                    <p className="text-xs text-muted-foreground">Elevated card</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">List</h4>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-success" />
                    <span>List item 1</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-success" />
                    <span>List item 2</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-success" />
                    <span>List item 3</span>
                  </li>
                </ul>
              </div>
              <div className="md:col-span-2">
                <h4 className="text-sm font-medium mb-2">Table</h4>
                <div className="border border-border rounded overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-muted">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">Name</th>
                        <th className="px-3 py-2 text-left font-medium">Status</th>
                        <th className="px-3 py-2 text-left font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-border">
                        <td className="px-3 py-2">Item 1</td>
                        <td className="px-3 py-2"><span className={styles.badge}>Active</span></td>
                        <td className="px-3 py-2"><button className="text-xs text-primary hover:underline">Edit</button></td>
                      </tr>
                      <tr className="border-t border-border">
                        <td className="px-3 py-2">Item 2</td>
                        <td className="px-3 py-2"><span className={styles.badge}>Active</span></td>
                        <td className="px-3 py-2"><button className="text-xs text-primary hover:underline">Edit</button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Avatars & Media Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Avatars & Media</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-sm">
                  JD
                </div>
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-semibold text-sm">
                  AB
                </div>
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-semibold text-sm">
                  CD
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                  U
                </div>
                <div>
                  <div className="font-medium text-sm">User Name</div>
                  <div className="text-xs text-muted-foreground">user@example.com</div>
                </div>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded border border-border flex items-center justify-center">
                  <Image className="w-8 h-8 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Overlays & Dialogs Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Overlays</h3>
            <div className="space-y-3">
              <div className="relative">
                <button
                  onMouseEnter={() => setTooltipVisible(true)}
                  onMouseLeave={() => setTooltipVisible(false)}
                  className={styles.button.primary}
                >
                  Hover for Tooltip
                </button>
                {tooltipVisible && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded whitespace-nowrap">
                    Tooltip text
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground"></div>
                  </div>
                )}
              </div>
              <button onClick={() => setModalOpen(true)} className={styles.button.primary}>
                Open Modal
              </button>
              <button onClick={() => setDrawerOpen(true)} className={styles.button.secondary}>
                Open Drawer
              </button>
            </div>
          </div>

          {/* Layout & Dividers Card */}
          <div className={styles.card}>
            <h3 className="text-lg font-semibold mb-3 pb-2 border-b border-border">Layout</h3>
            <div className="space-y-3">
              <div className="h-px bg-border"></div>
              <div className="h-0.5 bg-primary"></div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-border"></div>
                <span className="text-xs text-muted-foreground">OR</span>
                <div className="flex-1 h-px bg-border"></div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2 border border-border rounded text-center text-xs">1</div>
                <div className="p-2 border border-border rounded text-center text-xs">2</div>
                <div className="p-2 border border-border rounded text-center text-xs">3</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setModalOpen(false)}>
          <div className={styles.card + " max-w-md w-full mx-4"} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Modal Title</h3>
              <button onClick={() => setModalOpen(false)} className="p-1 hover:bg-muted rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">This is a modal dialog example.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setModalOpen(false)} className={styles.button.outline}>Cancel</button>
              <button onClick={() => setModalOpen(false)} className={styles.button.primary}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex" onClick={() => setDrawerOpen(false)}>
          <div className="flex-1 bg-black/50" onClick={() => setDrawerOpen(false)}></div>
          <div className={styles.card + " w-80 max-w-full"} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Drawer Title</h3>
              <button onClick={() => setDrawerOpen(false)} className="p-1 hover:bg-muted rounded">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">This is a drawer/sidebar example.</p>
          </div>
        </div>
      )}
    </div>
  );
};

