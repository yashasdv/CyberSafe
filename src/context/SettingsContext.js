import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getThemeColors } from '../theme/colors';
import { createTypography } from '../theme/typography';
import { DEFAULT_SETTINGS, loadSettings, resetSettings, saveSettings } from '../storage/settingsStorage';
import en from '../translations/en';
import kn from '../translations/kn';

const TRANSLATIONS = { en, kn };

const SettingsContext = createContext(null);

function resolveNestedKey(obj, keyPath) {
  if (!obj || !keyPath) return undefined;
  return keyPath.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    loadSettings().then((loaded) => {
      if (active) {
        setSettings(loaded);
        setIsReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const updateSetting = useCallback((patch) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const setLanguage = useCallback((language) => updateSetting({ language: language === 'kn' ? 'kn' : 'en' }), [updateSetting]);
  const setFontScale = useCallback((fontScale) => updateSetting({ fontScale }), [updateSetting]);
  const setHighContrast = useCallback((highContrast) => updateSetting({ highContrast: Boolean(highContrast) }), [updateSetting]);
  const setVoiceEnabled = useCallback((voiceEnabled) => updateSetting({ voiceEnabled: Boolean(voiceEnabled) }), [updateSetting]);

  const handleReset = useCallback(async () => {
    const fresh = await resetSettings();
    setSettings(fresh);
  }, []);

  const theme = useMemo(() => getThemeColors(settings.highContrast), [settings.highContrast]);
  const type = useMemo(() => createTypography(settings.fontScale, settings.language), [settings.fontScale, settings.language]);

  const t = useCallback(
    (key, params) => {
      const primary = resolveNestedKey(TRANSLATIONS[settings.language], key);
      const fallback = resolveNestedKey(TRANSLATIONS.en, key);
      let value = primary !== undefined ? primary : fallback !== undefined ? fallback : key;
      if (typeof value === 'string' && params) {
        Object.entries(params).forEach(([k, v]) => {
          value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        });
      }
      return value;
    },
    [settings.language]
  );

  const pickLang = useCallback(
    (bilingualObj) => {
      if (bilingualObj == null) return '';
      if (typeof bilingualObj === 'string' || Array.isArray(bilingualObj)) return bilingualObj;
      return bilingualObj[settings.language] ?? bilingualObj.en ?? '';
    },
    [settings.language]
  );

  const value = useMemo(
    () => ({
      ...settings,
      isReady,
      theme,
      type,
      t,
      pickLang,
      setLanguage,
      setFontScale,
      setHighContrast,
      setVoiceEnabled,
      resetAllSettings: handleReset,
    }),
    [settings, isReady, theme, type, t, pickLang, setLanguage, setFontScale, setHighContrast, setVoiceEnabled, handleReset]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
