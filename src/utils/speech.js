import * as Speech from 'expo-speech';

export async function checkVoiceAvailability(language = 'en') {
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    if (!Array.isArray(voices) || voices.length === 0) {
      return { available: true, hasPreferredLocale: false };
    }
    const targetPrefix = language === 'kn' ? 'kn' : 'en';
    const hasPreferredLocale = voices.some(
      (v) => typeof v.language === 'string' && v.language.toLowerCase().startsWith(targetPrefix)
    );
    return { available: true, hasPreferredLocale };
  } catch {
    return { available: false, hasPreferredLocale: false };
  }
}

export function speakText(text, language = 'en', onDone, onError) {
  if (!text) return;
  try {
    Speech.stop();
    Speech.speak(String(text), {
      language: language === 'kn' ? 'kn-IN' : 'en-IN',
      rate: 0.9,
      pitch: 1.0,
      onDone,
      onStopped: onDone,
      onError,
    });
  } catch (err) {
    if (onError) onError(err);
  }
}

export function stopSpeaking() {
  try {
    Speech.stop();
  } catch {
    // Ignore when speech engine is unavailable
  }
}
