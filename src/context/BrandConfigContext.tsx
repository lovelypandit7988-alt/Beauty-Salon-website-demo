import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { SavedPreset, StudioConfig } from '../types/studio';
import { BUILT_IN_PRESETS, DEFAULT_ELEVE_CONFIG } from '../data/presets';

const STORAGE_ACTIVE_KEY = 'eleve_studio_active_config_v1';
const STORAGE_PRESETS_KEY = 'eleve_studio_custom_presets_v1';

interface BrandConfigContextValue {
  config: StudioConfig;
  activePresetId: string | null;
  presets: SavedPreset[];
  updateConfig: (updater: StudioConfig | ((prev: StudioConfig) => StudioConfig)) => void;
  applyPreset: (presetId: string) => void;
  saveCustomPreset: (name: string, subtitle?: string) => SavedPreset;
  deleteCustomPreset: (presetId: string) => void;
  resetToDefault: () => void;
  importConfigJson: (rawJson: string) => { ok: boolean; error?: string };
  exportConfigJson: () => string;
}

const BrandConfigContext = createContext<BrandConfigContextValue | null>(null);

function loadStoredConfig(): StudioConfig {
  try {
    const raw = localStorage.getItem(STORAGE_ACTIVE_KEY);
    if (!raw) return DEFAULT_ELEVE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StudioConfig>;
    return {
      ...DEFAULT_ELEVE_CONFIG,
      ...parsed,
      colors: { ...DEFAULT_ELEVE_CONFIG.colors, ...(parsed.colors ?? {}) },
      bridal: { ...DEFAULT_ELEVE_CONFIG.bridal, ...(parsed.bridal ?? {}) },
      contact: { ...DEFAULT_ELEVE_CONFIG.contact, ...(parsed.contact ?? {}) },
    };
  } catch {
    return DEFAULT_ELEVE_CONFIG;
  }
}

function loadCustomPresets(): SavedPreset[] {
  try {
    const raw = localStorage.getItem(STORAGE_PRESETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BrandConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<StudioConfig>(() => loadStoredConfig());
  const [customPresets, setCustomPresets] = useState<SavedPreset[]>(() => loadCustomPresets());
  const [activePresetId, setActivePresetId] = useState<string | null>('preset-eleve-default');

  const presets = [...BUILT_IN_PRESETS, ...customPresets];

  // Sync dynamic CSS theme variables + document title whenever config updates
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--studio-ivory', config.colors.ivory);
    root.style.setProperty('--studio-champagne', config.colors.champagne);
    root.style.setProperty('--studio-nude', config.colors.nude);
    root.style.setProperty('--studio-espresso', config.colors.espresso);
    root.style.setProperty('--studio-gold', config.colors.gold);
    root.style.setProperty('--studio-white', config.colors.white);
    document.title = `${config.brandName} — ${config.tagline}`;

    try {
      localStorage.setItem(STORAGE_ACTIVE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRESETS_KEY, JSON.stringify(customPresets));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPresets]);

  const updateConfig = useCallback(
    (updater: StudioConfig | ((prev: StudioConfig) => StudioConfig)) => {
      setConfig((prev) => (typeof updater === 'function' ? updater(prev) : updater));
      setActivePresetId(null);
    },
    []
  );

  const applyPreset = useCallback(
    (presetId: string) => {
      const target = [...BUILT_IN_PRESETS, ...customPresets].find((p) => p.id === presetId);
      if (!target) return;
      setConfig(structuredClone(target.config));
      setActivePresetId(presetId);
    },
    [customPresets]
  );

  const saveCustomPreset = useCallback(
    (name: string, subtitle = 'Saved custom studio preset'): SavedPreset => {
      const created: SavedPreset = {
        id: `custom-${Date.now()}`,
        name: name.trim() || config.brandName,
        subtitle: subtitle.trim() || config.tagline,
        isBuiltIn: false,
        updatedAt: new Date().toISOString(),
        config: structuredClone(config),
      };
      setCustomPresets((prev) => [created, ...prev]);
      setActivePresetId(created.id);
      return created;
    },
    [config]
  );

  const deleteCustomPreset = useCallback((presetId: string) => {
    setCustomPresets((prev) => prev.filter((p) => p.id !== presetId));
    setActivePresetId((curr) => (curr === presetId ? null : curr));
  }, []);

  const resetToDefault = useCallback(() => {
    setConfig(structuredClone(DEFAULT_ELEVE_CONFIG));
    setActivePresetId('preset-eleve-default');
  }, []);

  const exportConfigJson = useCallback(() => {
    return JSON.stringify(config, null, 2);
  }, [config]);

  const importConfigJson = useCallback((rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<StudioConfig>;
      if (!parsed || typeof parsed !== 'object' || !parsed.brandName) {
        return { ok: false, error: 'Invalid studio configuration JSON (missing brandName).' };
      }
      setConfig({
        ...DEFAULT_ELEVE_CONFIG,
        ...parsed,
        colors: { ...DEFAULT_ELEVE_CONFIG.colors, ...(parsed.colors ?? {}) },
        bridal: { ...DEFAULT_ELEVE_CONFIG.bridal, ...(parsed.bridal ?? {}) },
        contact: { ...DEFAULT_ELEVE_CONFIG.contact, ...(parsed.contact ?? {}) },
      });
      setActivePresetId(null);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Please verify the file syntax.' };
    }
  }, []);

  return (
    <BrandConfigContext.Provider
      value={{
        config,
        activePresetId,
        presets,
        updateConfig,
        applyPreset,
        saveCustomPreset,
        deleteCustomPreset,
        resetToDefault,
        importConfigJson,
        exportConfigJson,
      }}
    >
      {children}
    </BrandConfigContext.Provider>
  );
}

export function useBrandConfig() {
  const ctx = useContext(BrandConfigContext);
  if (!ctx) {
    throw new Error('useBrandConfig must be used inside BrandConfigProvider');
  }
  return ctx;
}
