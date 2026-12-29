import AsyncStorage from '@react-native-async-storage/async-storage';

// Privacy-first: ONLY UI preferences are persisted.
// User-submitted messages and URLs are NEVER written to storage.
const SETTINGS_KEY = '@cybersafe_settings_v1';

export const DEFAULT_SETTINGS = {
  language: 'en', // 'en' | 'kn'
  fontScale: 'normal', // 'normal' | 'large' | 'xlarge'
  highContrast: false,
  voiceEnabled: false,
};

export async function loadSettings() {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      language: parsed.language === 'kn' ? 'kn' : 'en',
      fontScale: ['normal', 'large', 'xlarge'].includes(parsed.fontScale)
        ? parsed.fontScale
        : 'normal',
      highContrast: Boolean(parsed.highContrast),
      voiceEnabled: Boolean(parsed.voiceEnabled),
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings) {
  const safePayload = {
    language: settings.language === 'kn' ? 'kn' : 'en',
    fontScale: ['normal', 'large', 'xlarge'].includes(settings.fontScale)
      ? settings.fontScale
      : 'normal',
    highContrast: Boolean(settings.highContrast),
    voiceEnabled: Boolean(settings.voiceEnabled),
  };
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(safePayload));
    return true;
  } catch {
    return false;
  }
}

export async function resetSettings() {
  try {
    await AsyncStorage.removeItem(SETTINGS_KEY);
    return { ...DEFAULT_SETTINGS };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
