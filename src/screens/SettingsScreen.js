import React from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function SettingsScreen({ navigation }) {
  const {
    theme,
    type,
    t,
    language,
    setLanguage,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    voiceEnabled,
    setVoiceEnabled,
    resetAllSettings,
  } = useSettings();
  const insets = useSafeAreaInsets();

  const fontOptions = [
    { key: 'normal', label: t('settings.sizeNormal') },
    { key: 'large', label: t('settings.sizeLarge') },
    { key: 'xlarge', label: t('settings.sizeXLarge') },
  ];

  const handleReset = () => {
    Alert.alert(t('settings.resetConfirmTitle'), t('settings.resetConfirmMsg'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.reset'),
        style: 'destructive',
        onPress: () => resetAllSettings(),
      },
    ]);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.settings')}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + SPACING.xxl },
        ]}
      >
        {/* Language */}
        <Card style={{ marginBottom: SPACING.md }}>
          <Text style={[type.h2, { color: theme.primary }]}>{t('settings.languageSection')}</Text>
          <Text style={[type.small, { color: theme.textSecondary, marginTop: 2, marginBottom: SPACING.md }]}>
            {t('settings.languageDesc')}
          </Text>
          <View style={styles.optionRow}>
            {[
              { code: 'en', label: t('settings.english') },
              { code: 'kn', label: t('settings.kannada') },
            ].map((opt) => {
              const active = language === opt.code;
              return (
                <TouchableOpacity
                  key={opt.code}
                  onPress={() => setLanguage(opt.code)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={[
                    styles.optionBtn,
                    {
                      backgroundColor: active ? theme.primary : theme.surfaceAlt,
                      borderColor: active ? theme.primary : theme.border,
                      borderWidth: theme.borderWidth,
                    },
                  ]}
                >
                  <Text style={[type.bodyBold, { color: active ? theme.primaryText : theme.text }]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Text Size */}
        <Card style={{ marginBottom: SPACING.md }}>
          <Text style={[type.h2, { color: theme.primary }]}>{t('settings.textSizeSection')}</Text>
          <Text style={[type.small, { color: theme.textSecondary, marginTop: 2, marginBottom: SPACING.md }]}>
            {t('settings.textSizeDesc')}
          </Text>
          <View style={styles.optionRow}>
            {fontOptions.map((opt) => {
              const active = fontScale === opt.key;
              return (
                <TouchableOpacity
                  key={opt.key}
                  onPress={() => setFontScale(opt.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  style={[
                    styles.optionBtn,
                    {
                      backgroundColor: active ? theme.primary : theme.surfaceAlt,
                      borderColor: active ? theme.primary : theme.border,
                      borderWidth: theme.borderWidth,
                    },
                  ]}
                >
                  <Text style={[type.smallBold, { color: active ? theme.primaryText : theme.text, textAlign: 'center' }]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={[styles.previewBox, { backgroundColor: theme.accentSoft, borderColor: theme.accentBorder }]}>
            <Text style={[type.caption, { color: theme.primary, fontWeight: '700' }]}>
              {t('settings.previewLabel')}
            </Text>
            <Text style={[type.body, { color: theme.text, marginTop: 2 }]}>
              {t('settings.previewText')}
            </Text>
          </View>
        </Card>

        {/* High Contrast */}
        <Card style={{ marginBottom: SPACING.md }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
            {t('settings.contrastSection')}
          </Text>
          <View style={styles.switchRow}>
            <View style={{ flex: 1, paddingRight: SPACING.md }}>
              <Text style={[type.bodyBold, { color: theme.text }]}>
                {t('settings.highContrastTitle')}
              </Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('settings.highContrastDesc')}
              </Text>
            </View>
            <Switch
              value={highContrast}
              onValueChange={setHighContrast}
              trackColor={{ false: theme.borderStrong, true: theme.primary }}
              thumbColor="#FFFFFF"
              accessibilityLabel={t('settings.highContrastTitle')}
            />
          </View>
        </Card>

        {/* Voice Readout */}
        <Card style={{ marginBottom: SPACING.md }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
            {t('settings.voiceSection')}
          </Text>
          <View style={styles.switchRow}>
            <View style={{ flex: 1, paddingRight: SPACING.md }}>
              <Text style={[type.bodyBold, { color: theme.text }]}>
                {t('settings.voiceTitle')}
              </Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('settings.voiceDesc')}
              </Text>
            </View>
            <Switch
              value={voiceEnabled}
              onValueChange={setVoiceEnabled}
              trackColor={{ false: theme.borderStrong, true: theme.primary }}
              thumbColor="#FFFFFF"
              accessibilityLabel={t('settings.voiceTitle')}
            />
          </View>
          <Text style={[type.caption, { color: theme.textMuted, marginTop: SPACING.sm }]}>
            {t('settings.voiceNote')}
          </Text>
        </Card>

        {/* Privacy Summary */}
        <Card variant="muted" style={{ marginBottom: SPACING.md }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
            {t('settings.privacySection')}
          </Text>
          {t('settings.privacyPoints').map((pt, idx) => (
            <View key={`${idx}-${pt.slice(0, 10)}`} style={styles.bulletRow}>
              <Ionicons name="lock-closed" size={16} color={theme.primary} style={{ marginRight: SPACING.sm, marginTop: 3 }} />
              <Text style={[type.small, { color: theme.text, flex: 1 }]}>{pt}</Text>
            </View>
          ))}
        </Card>

        {/* Reset */}
        <Card style={{ marginBottom: SPACING.md }}>
          <Text style={[type.bodyBold, { color: theme.text }]}>{t('settings.resetTitle')}</Text>
          <Text style={[type.small, { color: theme.textSecondary, marginTop: 2, marginBottom: SPACING.md }]}>
            {t('settings.resetDesc')}
          </Text>
          <Button
            label={t('settings.resetBtn')}
            icon="refresh-outline"
            variant="outline"
            onPress={handleReset}
          />
        </Card>

        {/* About */}
        <Card>
          <Text style={[type.h2, { color: theme.primary }]}>{t('settings.aboutSection')}</Text>
          <Text style={[type.bodyBold, { color: theme.text, marginTop: SPACING.xs }]}>
            {t('app.name')} — {t('app.version')}
          </Text>
          <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
            {t('app.tagline')}
          </Text>
          <Text style={[type.caption, { color: theme.textMuted, marginTop: SPACING.sm }]}>
            {t('common.notAffiliated')}
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  optionRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  optionBtn: {
    flex: 1,
    minHeight: TOUCH_TARGET,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  previewBox: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
