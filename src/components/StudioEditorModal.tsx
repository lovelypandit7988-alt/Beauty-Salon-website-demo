import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBrandConfig } from '../context/BrandConfigContext';
import { EDITORIAL_IMAGES } from '../data/presets';

interface StudioEditorModalProps {
  open: boolean;
  onClose: () => void;
}

type EditorTab = 'presets' | 'brand' | 'services' | 'packages' | 'faqs' | 'contact';

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'presets', label: 'Presets & JSON' },
  { id: 'brand', label: 'Brand & Palette' },
  { id: 'services', label: 'Services & Rates' },
  { id: 'packages', label: 'Packages & Reviews' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'contact', label: 'Contact & Gallery' },
];

export function StudioEditorModal({ open, onClose }: StudioEditorModalProps) {
  const {
    config,
    activePresetId,
    presets,
    updateConfig,
    applyPreset,
    saveCustomPreset,
    deleteCustomPreset,
    resetToDefault,
    exportConfigJson,
    importConfigJson,
  } = useBrandConfig();

  const [activeTab, setActiveTab] = useState<EditorTab>('presets');
  const [presetName, setPresetName] = useState('');
  const [presetSubtitle, setPresetSubtitle] = useState('');
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const notify = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => setFeedback(null), 3200);
  };

  const handleSavePreset = (e: React.FormEvent) => {
    e.preventDefault();
    const label = presetName.trim() || `${config.shortMark} Custom Preset`;
    saveCustomPreset(label, presetSubtitle.trim() || config.tagline);
    setPresetName('');
    setPresetSubtitle('');
    notify('ok', `Saved "${label}" to your browser presets.`);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([exportConfigJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.shortMark.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-studio-config.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('ok', 'Exported studio configuration JSON.');
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportConfigJson());
      notify('ok', 'Copied studio configuration JSON to clipboard.');
    } catch {
      notify('err', 'Clipboard access unavailable in this browser.');
    }
  };

  const handleImportJson = () => {
    if (!importText.trim()) {
      notify('err', 'Paste a valid studio configuration JSON first.');
      return;
    }
    const res = importConfigJson(importText);
    if (res.ok) {
      setImportText('');
      notify('ok', 'Imported custom studio configuration.');
    } else {
      notify('err', res.error || 'Import failed.');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dedicated Studio Editor and Salon Presets"
          className="fixed inset-0 z-[80] flex items-center justify-center p-0 sm:p-4 md:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B1513]/72 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[var(--studio-champagne)]/60 bg-[var(--studio-ivory)] text-[var(--studio-espresso)] shadow-2xl"
          >
            {/* Editor Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--studio-champagne)]/50 bg-[var(--studio-white)] px-6 py-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[var(--studio-gold)]">
                  Reusable Business System
                </p>
                <h2 className="font-editorial text-2xl font-medium text-[var(--studio-espresso)]">
                  Studio Editor &amp; Saved Salon Presets
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetToDefault();
                    notify('ok', 'Restored ÉLÉVÉ Beauty Studio default configuration.');
                  }}
                  className="inline-flex items-center gap-2 border border-[var(--studio-champagne)]/70 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-espresso)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Default</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-[var(--studio-espresso)] px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)] transition-colors hover:bg-[var(--studio-gold)]"
                >
                  <span>Done &amp; Preview</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Inline status toast */}
            {feedback && (
              <div
                role="status"
                className={`border-b px-6 py-2.5 text-xs font-medium ${
                  feedback.type === 'ok'
                    ? 'border-[var(--studio-gold)]/40 bg-[var(--studio-nude)]/70 text-[var(--studio-espresso)]'
                    : 'border-[#9A3412]/30 bg-[#FEF2F2] text-[#9A3412]'
                }`}
              >
                {feedback.text}
              </div>
            )}

            {/* Tabs bar */}
            <div className="flex items-center gap-1 overflow-x-auto border-b border-[var(--studio-champagne)]/45 bg-[var(--studio-ivory)] px-6 py-2.5">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 whitespace-nowrap px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? 'bg-[var(--studio-espresso)] text-[var(--studio-ivory)]'
                        : 'text-[var(--studio-espresso)]/70 hover:bg-[var(--studio-nude)]/70 hover:text-[var(--studio-espresso)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Editor Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {/* TAB 1: PRESETS & JSON */}
              {activeTab === 'presets' && (
                <div className="space-y-10">
                  <div>
                    <h3 className="font-editorial text-2xl text-[var(--studio-espresso)]">
                      Switch Studio Theme &amp; Salon Preset
                    </h3>
                    <p className="mt-1 text-sm text-[var(--studio-espresso)]/68">
                      Select a curated preset to instantly adapt the palette, typography copy, 3D
                      flacon monogram, and studio identity—or save your own custom presets below.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                      {presets.map((preset) => {
                        const isActive = activePresetId === preset.id;
                        return (
                          <div
                            key={preset.id}
                            className={`flex flex-col justify-between border p-5 transition-colors ${
                              isActive
                                ? 'border-[var(--studio-espresso)] bg-[var(--studio-white)]'
                                : 'border-[var(--studio-champagne)]/60 bg-[var(--studio-white)]/65 hover:border-[var(--studio-gold)]'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                                  {preset.isBuiltIn ? 'Curated Preset' : 'Saved Custom'}
                                </span>
                                <div className="flex items-center gap-1">
                                  {[
                                    preset.config.colors.ivory,
                                    preset.config.colors.champagne,
                                    preset.config.colors.gold,
                                    preset.config.colors.espresso,
                                  ].map((hex) => (
                                    <span
                                      key={hex}
                                      className="h-3.5 w-3.5 rounded-full border border-black/15"
                                      style={{ backgroundColor: hex }}
                                    />
                                  ))}
                                </div>
                              </div>

                              <h4 className="font-editorial mt-3 text-2xl text-[var(--studio-espresso)]">
                                {preset.name}
                              </h4>
                              <p className="mt-1 text-xs leading-relaxed text-[var(--studio-espresso)]/65">
                                {preset.subtitle}
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between gap-2 pt-3">
                              <button
                                type="button"
                                onClick={() => {
                                  applyPreset(preset.id);
                                  notify('ok', `Applied preset "${preset.name}".`);
                                }}
                                className={`flex-1 px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                                  isActive
                                    ? 'bg-[var(--studio-gold)] text-[var(--studio-white)]'
                                    : 'bg-[var(--studio-espresso)] text-[var(--studio-ivory)] hover:bg-[var(--studio-gold)]'
                                }`}
                              >
                                {isActive ? 'Active Preset' : 'Apply Preset'}
                              </button>

                              {!preset.isBuiltIn && (
                                <button
                                  type="button"
                                  aria-label={`Delete preset ${preset.name}`}
                                  onClick={() => {
                                    deleteCustomPreset(preset.id);
                                    notify('ok', `Removed custom preset "${preset.name}".`);
                                  }}
                                  className="flex h-9 w-9 items-center justify-center border border-[var(--studio-champagne)]/70 text-[var(--studio-espresso)]/70 hover:border-[#9A3412] hover:text-[#9A3412]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Save current edits as a new named preset */}
                  <form
                    onSubmit={handleSavePreset}
                    className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-6"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                      <Save className="h-3.5 w-3.5" />
                      <span>Save Current Configuration as New Salon Preset</span>
                    </div>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
                      <input
                        type="text"
                        placeholder="Preset name (e.g. Aura Bridal Mumbai)"
                        value={presetName}
                        onChange={(e) => setPresetName(e.target.value)}
                        className="border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-4 py-2.5 text-sm md:col-span-5"
                      />
                      <input
                        type="text"
                        placeholder="Short description or palette note"
                        value={presetSubtitle}
                        onChange={(e) => setPresetSubtitle(e.target.value)}
                        className="border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-4 py-2.5 text-sm md:col-span-4"
                      />
                      <button
                        type="submit"
                        className="bg-[var(--studio-espresso)] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-ivory)] hover:bg-[var(--studio-gold)] md:col-span-3"
                      >
                        Save Preset
                      </button>
                    </div>
                  </form>

                  {/* JSON Export & Import */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-6">
                      <h4 className="font-editorial text-xl">Export Current Studio JSON</h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--studio-espresso)]/65">
                        Download or copy the complete JSON blueprint to reuse this brand setup for
                        another beauty parlour, bridal artist, or salon deployment.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={handleDownloadJson}
                          className="inline-flex items-center gap-2 bg-[var(--studio-espresso)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)] hover:bg-[var(--studio-gold)]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download JSON</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyJson}
                          className="inline-flex items-center gap-2 border border-[var(--studio-espresso)]/35 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)] hover:border-[var(--studio-espresso)]"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy JSON</span>
                        </button>
                      </div>
                    </div>

                    <div className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-6">
                      <h4 className="font-editorial text-xl">Import Studio JSON</h4>
                      <textarea
                        rows={3}
                        placeholder="Paste exported studio JSON here..."
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        className="mt-3 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 p-3 font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleImportJson}
                        className="mt-3 inline-flex items-center gap-2 border border-[var(--studio-espresso)] bg-[var(--studio-espresso)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)] hover:bg-[var(--studio-gold)]"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Apply Imported JSON</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: BRAND & PALETTE */}
              {activeTab === 'brand' && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-5 lg:col-span-7">
                    <h3 className="font-editorial text-2xl">Brand Identity &amp; Editorial Copy</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                          Full Business Name
                        </span>
                        <input
                          type="text"
                          value={config.brandName}
                          onChange={(e) =>
                            updateConfig((prev) => ({ ...prev, brandName: e.target.value }))
                          }
                          className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                          Logo Wordmark (Also updates 3D Bottle)
                        </span>
                        <input
                          type="text"
                          value={config.shortMark}
                          onChange={(e) =>
                            updateConfig((prev) => ({ ...prev, shortMark: e.target.value }))
                          }
                          className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                        Brand Tagline
                      </span>
                      <input
                        type="text"
                        value={config.tagline}
                        onChange={(e) =>
                          updateConfig((prev) => ({ ...prev, tagline: e.target.value }))
                        }
                        className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                      />
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                          Hero Headline Line 1
                        </span>
                        <input
                          type="text"
                          value={config.heroHeadlineLine1}
                          onChange={(e) =>
                            updateConfig((prev) => ({ ...prev, heroHeadlineLine1: e.target.value }))
                          }
                          className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                        />
                      </label>
                      <label className="block">
                        <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                          Hero Headline Line 2 (Italic)
                        </span>
                        <input
                          type="text"
                          value={config.heroHeadlineLine2}
                          onChange={(e) =>
                            updateConfig((prev) => ({ ...prev, heroHeadlineLine2: e.target.value }))
                          }
                          className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                        Hero Supporting Copy
                      </span>
                      <textarea
                        rows={2}
                        value={config.heroSupportingText}
                        onChange={(e) =>
                          updateConfig((prev) => ({ ...prev, heroSupportingText: e.target.value }))
                        }
                        className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                        About Heading
                      </span>
                      <input
                        type="text"
                        value={config.aboutHeading}
                        onChange={(e) =>
                          updateConfig((prev) => ({ ...prev, aboutHeading: e.target.value }))
                        }
                        className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)]/70">
                        Brand Philosophy Statement
                      </span>
                      <textarea
                        rows={3}
                        value={config.aboutCopy}
                        onChange={(e) =>
                          updateConfig((prev) => ({ ...prev, aboutCopy: e.target.value }))
                        }
                        className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                      />
                    </label>
                  </div>

                  {/* Live Color Palette Tokens */}
                  <div className="space-y-5 lg:col-span-5">
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-[var(--studio-gold)]" />
                      <h3 className="font-editorial text-2xl">Live Colour System</h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--studio-espresso)]/65">
                      Adjust any swatch to re-theme the entire experience instantaneously.
                    </p>

                    <div className="space-y-3 border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-5">
                      {(
                        [
                          ['ivory', 'Warm Ivory Canvas'],
                          ['champagne', 'Champagne Hairlines'],
                          ['nude', 'Soft Nude Surface'],
                          ['espresso', 'Espresso Primary Ink'],
                          ['gold', 'Muted Gold Accent'],
                          ['white', 'Pure White Surface'],
                        ] as const
                      ).map(([key, label]) => (
                        <div
                          key={key}
                          className="flex items-center justify-between gap-4 border-b border-[var(--studio-champagne)]/30 pb-3 last:border-b-0 last:pb-0"
                        >
                          <div>
                            <p className="text-xs font-medium text-[var(--studio-espresso)]">
                              {label}
                            </p>
                            <p className="font-mono text-[11px] uppercase text-[var(--studio-espresso)]/55">
                              {config.colors[key]}
                            </p>
                          </div>
                          <input
                            type="color"
                            aria-label={`Choose ${label} colour`}
                            value={config.colors[key]}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                colors: { ...prev.colors, [key]: e.target.value },
                              }))
                            }
                            className="h-9 w-14 cursor-pointer border border-[var(--studio-champagne)] bg-transparent p-0.5"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: SERVICES & PRICING */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-editorial text-2xl">Services &amp; Illustrative Pricing</h3>
                      <p className="text-xs text-[var(--studio-espresso)]/65">
                        Edit service names, INR rates, durations, and descriptions live.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
                          ...prev,
                          services: [
                            ...prev.services,
                            {
                              id: `service-${Date.now()}`,
                              name: 'Bespoke Ritual',
                              category: 'Studio Care',
                              startingPriceInr: 2200,
                              priceDisplay: 'Starting at ₹2,200',
                              duration: '60 mins',
                              shortDescription:
                                'Custom beauty treatment crafted around your preferences.',
                              fullDescription:
                                'A personalised appointment tailored to your skin, hair, and styling goals.',
                              highlights: ['Personal consultation', 'Luxury studio preparation'],
                              imageUrl: EDITORIAL_IMAGES.editorial,
                              imageAlt: 'Luxury beauty studio ritual',
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-2 bg-[var(--studio-espresso)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)] hover:bg-[var(--studio-gold)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Service</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {config.services.map((service, idx) => (
                      <div
                        key={service.id}
                        className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-5"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                            Service 0{idx + 1}
                          </span>
                          {config.services.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  services: prev.services.filter((s) => s.id !== service.id),
                                }))
                              }
                              className="inline-flex items-center gap-1 text-xs text-[var(--studio-espresso)]/60 hover:text-[#9A3412]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                          <input
                            type="text"
                            value={service.name}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                services: prev.services.map((s) =>
                                  s.id === service.id ? { ...s, name: e.target.value } : s
                                ),
                              }))
                            }
                            placeholder="Service Name"
                            className="border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            value={service.category}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                services: prev.services.map((s) =>
                                  s.id === service.id ? { ...s, category: e.target.value } : s
                                ),
                              }))
                            }
                            placeholder="Category"
                            className="border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            value={service.priceDisplay}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                services: prev.services.map((s) =>
                                  s.id === service.id ? { ...s, priceDisplay: e.target.value } : s
                                ),
                              }))
                            }
                            placeholder="Starting at ₹..."
                            className="border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            value={service.duration}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                services: prev.services.map((s) =>
                                  s.id === service.id ? { ...s, duration: e.target.value } : s
                                ),
                              }))
                            }
                            placeholder="Duration"
                            className="border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                          />
                        </div>

                        <textarea
                          rows={2}
                          value={service.shortDescription}
                          onChange={(e) =>
                            updateConfig((prev) => ({
                              ...prev,
                              services: prev.services.map((s) =>
                                s.id === service.id
                                  ? { ...s, shortDescription: e.target.value }
                                  : s
                              ),
                            }))
                          }
                          className="mt-3 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: PACKAGES & TESTIMONIALS */}
              {activeTab === 'packages' && (
                <div className="space-y-10">
                  <div>
                    <h3 className="font-editorial text-2xl">Beauty Packages</h3>
                    <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
                      {config.packages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="space-y-3 border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                              Package Tier
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  packages: prev.packages.map((p) => ({
                                    ...p,
                                    recommended: p.id === pkg.id,
                                  })),
                                }))
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase ${
                                pkg.recommended
                                  ? 'bg-[var(--studio-espresso)] text-[var(--studio-ivory)]'
                                  : 'border border-[var(--studio-champagne)] text-[var(--studio-espresso)]/70'
                              }`}
                            >
                              {pkg.recommended && <Check className="h-3 w-3" />}
                              <span>{pkg.recommended ? 'Recommended' : 'Set Recommended'}</span>
                            </button>
                          </div>

                          <input
                            type="text"
                            value={pkg.name}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                packages: prev.packages.map((p) =>
                                  p.id === pkg.id ? { ...p, name: e.target.value } : p
                                ),
                              }))
                            }
                            className="w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm font-medium"
                          />
                          <input
                            type="text"
                            value={pkg.priceDisplay}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                packages: prev.packages.map((p) =>
                                  p.id === pkg.id ? { ...p, priceDisplay: e.target.value } : p
                                ),
                              }))
                            }
                            className="w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                          />
                          <textarea
                            rows={2}
                            value={pkg.description}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                packages: prev.packages.map((p) =>
                                  p.id === pkg.id ? { ...p, description: e.target.value } : p
                                ),
                              }))
                            }
                            className="w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-xs"
                          />
                          <label className="block">
                            <span className="text-[10px] tracking-[0.14em] uppercase text-[var(--studio-espresso)]/60">
                              Inclusions (one per line)
                            </span>
                            <textarea
                              rows={4}
                              value={pkg.inclusions.join('\n')}
                              onChange={(e) =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  packages: prev.packages.map((p) =>
                                    p.id === pkg.id
                                      ? {
                                          ...p,
                                          inclusions: e.target.value
                                            .split('\n')
                                            .map((line) => line.trim())
                                            .filter(Boolean),
                                        }
                                      : p
                                  ),
                                }))
                              }
                              className="mt-1 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-xs"
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sample Testimonials */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-editorial text-2xl">Sample Testimonials</h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateConfig((prev) => ({
                            ...prev,
                            testimonials: [
                              ...prev.testimonials,
                              {
                                id: `test-${Date.now()}`,
                                quote: 'Thoughtful artistry and serene luxury from start to finish.',
                                author: 'Kavya Rao',
                                occasion: 'Concept Studio Guest',
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 border border-[var(--studio-espresso)] px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase hover:bg-[var(--studio-espresso)] hover:text-[var(--studio-ivory)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Testimonial</span>
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {config.testimonials.map((t) => (
                        <div
                          key={t.id}
                          className="space-y-2.5 border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-4"
                        >
                          <textarea
                            rows={2}
                            value={t.quote}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                testimonials: prev.testimonials.map((item) =>
                                  item.id === t.id ? { ...item, quote: e.target.value } : item
                                ),
                              }))
                            }
                            className="w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={t.author}
                              onChange={(e) =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  testimonials: prev.testimonials.map((item) =>
                                    item.id === t.id ? { ...item, author: e.target.value } : item
                                  ),
                                }))
                              }
                              className="flex-1 border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-1.5 text-xs"
                            />
                            <input
                              type="text"
                              value={t.occasion}
                              onChange={(e) =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  testimonials: prev.testimonials.map((item) =>
                                    item.id === t.id ? { ...item, occasion: e.target.value } : item
                                  ),
                                }))
                              }
                              className="flex-1 border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-1.5 text-xs"
                            />
                            {config.testimonials.length > 1 && (
                              <button
                                type="button"
                                aria-label="Remove testimonial"
                                onClick={() =>
                                  updateConfig((prev) => ({
                                    ...prev,
                                    testimonials: prev.testimonials.filter((item) => item.id !== t.id),
                                  }))
                                }
                                className="p-1.5 text-[var(--studio-espresso)]/60 hover:text-[#9A3412]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: EDITABLE FAQS */}
              {activeTab === 'faqs' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-editorial text-2xl">Editable Studio FAQs</h3>
                      <p className="text-xs text-[var(--studio-espresso)]/65">
                        Customize questions and answers for your salon policies and booking flow.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
                          ...prev,
                          faqs: [
                            ...prev.faqs,
                            {
                              id: `faq-${Date.now()}`,
                              question: 'New Studio Question',
                              answer: 'Provide clear, helpful guidance for your studio guests here.',
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-2 bg-[var(--studio-espresso)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-ivory)] hover:bg-[var(--studio-gold)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add FAQ</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {config.faqs.map((faq, idx) => (
                      <div
                        key={faq.id}
                        className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-4"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--studio-gold)]">
                            Q{idx + 1}
                          </span>
                          {config.faqs.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  faqs: prev.faqs.filter((f) => f.id !== faq.id),
                                }))
                              }
                              className="text-xs text-[var(--studio-espresso)]/60 hover:text-[#9A3412]"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) =>
                            updateConfig((prev) => ({
                              ...prev,
                              faqs: prev.faqs.map((f) =>
                                f.id === faq.id ? { ...f, question: e.target.value } : f
                              ),
                            }))
                          }
                          className="w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm font-medium"
                        />
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) =>
                            updateConfig((prev) => ({
                              ...prev,
                              faqs: prev.faqs.map((f) =>
                                f.id === faq.id ? { ...f, answer: e.target.value } : f
                              ),
                            }))
                          }
                          className="mt-2.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-2 text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: CONTACT, HOURS & GALLERY CAPTIONS */}
              {activeTab === 'contact' && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <h3 className="font-editorial text-2xl">Contact, WhatsApp &amp; Hours</h3>
                    {(
                      [
                        ['whatsappNumber', 'WhatsApp Number (digits with country code, e.g. 9198...)'],
                        ['phoneDisplay', 'Display Phone Number'],
                        ['email', 'Studio Email'],
                        ['cityLabel', 'City / Flagship Label'],
                        ['address', 'Studio Street Address'],
                        ['openingHours', 'Opening Hours'],
                        ['instagramUrl', 'Instagram URL'],
                        ['pinterestUrl', 'Pinterest URL'],
                        ['facebookUrl', 'Facebook URL'],
                      ] as const
                    ).map(([field, label]) => (
                      <label key={field} className="block">
                        <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--studio-espresso)]/70">
                          {label}
                        </span>
                        <input
                          type="text"
                          value={config.contact[field]}
                          onChange={(e) =>
                            updateConfig((prev) => ({
                              ...prev,
                              contact: { ...prev.contact, [field]: e.target.value },
                            }))
                          }
                          className="mt-1.5 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] px-3.5 py-2.5 text-sm"
                        />
                      </label>
                    ))}
                  </div>

                  <div className="space-y-4 lg:col-span-6">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[var(--studio-gold)]" />
                      <h3 className="font-editorial text-2xl">Gallery Titles &amp; Captions</h3>
                    </div>
                    <div className="space-y-3">
                      {config.gallery.map((item) => (
                        <div
                          key={item.id}
                          className="border border-[var(--studio-champagne)]/55 bg-[var(--studio-white)] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) =>
                                updateConfig((prev) => ({
                                  ...prev,
                                  gallery: prev.gallery.map((g) =>
                                    g.id === item.id ? { ...g, title: e.target.value } : g
                                  ),
                                }))
                              }
                              className="flex-1 border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-1.5 text-sm font-medium"
                            />
                            <span className="shrink-0 text-[10px] tracking-[0.16em] uppercase text-[var(--studio-gold)]">
                              {item.category}
                            </span>
                          </div>
                          <input
                            type="text"
                            value={item.caption}
                            onChange={(e) =>
                              updateConfig((prev) => ({
                                ...prev,
                                gallery: prev.gallery.map((g) =>
                                  g.id === item.id ? { ...g, caption: e.target.value } : g
                                ),
                              }))
                            }
                            className="mt-2 w-full border border-[var(--studio-champagne)]/70 bg-[var(--studio-ivory)]/40 px-3 py-1.5 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
