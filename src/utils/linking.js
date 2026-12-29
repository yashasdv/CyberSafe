import { Alert, Linking } from 'react-native';

export async function safeDial(phoneNumber, labels = {}) {
  const cleaned = String(phoneNumber || '').replace(/[^\d+]/g, '');
  if (!cleaned) return false;
  const url = `tel:${cleaned}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return true;
    }
    Alert.alert(
      labels.title || 'Unable to open dialler',
      labels.message || `Please dial ${cleaned} manually from your phone app.`
    );
    return false;
  } catch {
    Alert.alert(
      labels.title || 'Unable to open dialler',
      labels.message || `Please dial ${cleaned} manually from your phone app.`
    );
    return false;
  }
}

export async function safeOpenExternalUrl(url, labels = {}) {
  if (!url || !/^https:\/\//i.test(url)) {
    Alert.alert(
      labels.title || 'Unable to open link',
      labels.message || 'Only verified HTTPS links can be opened from CyberSafe.'
    );
    return false;
  }
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return true;
    }
    Alert.alert(
      labels.title || 'Unable to open link',
      labels.message || `Please open ${url} in your browser.`
    );
    return false;
  } catch {
    Alert.alert(
      labels.title || 'Unable to open link',
      labels.message || `Please open ${url} in your browser.`
    );
    return false;
  }
}
