import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import InputField from '../components/InputField';
import RiskIndicator from '../components/RiskIndicator';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { SAMPLE_URLS } from '../data/detectionRules';
import { analyzeUrl } from '../logic/urlAnalyzer';
import { RADII, SPACING } from '../theme/spacing';

export default function URLCheckerScreen({ navigation, route }) {
  const { theme, type, t } = useSettings();
  const insets = useSafeAreaInsets();

  // Privacy-first & safety-first: URL is NEVER opened, fetched, rendered clickable, or persisted.
  const [urlInput, setUrlInput] = useState(route?.params?.initialUrl || '');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (route?.params?.initialUrl) {
      setUrlInput(route.params.initialUrl);
      setResult(analyzeUrl(route.params.initialUrl));
    }
  }, [route?.params?.initialUrl]);

  const handleInspect = () => {
    const analysis = analyzeUrl(urlInput);
    if (analysis.isEmpty) {
      setError(t('urlChecker.emptyError'));
      setResult(null);
      return;
    }
    setError('');
    setResult(analysis);
  };

  const handlePaste = async () => {
    try {
      const clip = await Clipboard.getStringAsync();
      if (clip) {
        setUrlInput(clip.trim());
        setError('');
      }
    } catch {
      Alert.alert(t('common.privacyNote'), t('common.pasteUnavailable'));
    }
  };

  const handleSample = (sampleUrl) => {
    setUrlInput(sampleUrl);
    setError('');
    setResult(analyzeUrl(sampleUrl));
  };

  const handleClear = () => {
    setUrlInput('');
    setError('');
    setResult(null);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.urlChecker')}
        subtitle={t('common.offlineReady')}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + SPACING.xxl },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <DisclaimerBanner
          tone="info"
          title={t('risk.urlDisclaimerTitle')}
          text={t('risk.urlDisclaimer')}
          style={{ marginBottom: SPACING.md }}
        />

        <Card style={{ marginBottom: SPACING.md }}>
          <InputField
            label={t('urlChecker.inputLabel')}
            value={urlInput}
            onChangeText={(val) => {
              setUrlInput(val);
              if (error) setError('');
            }}
            placeholder={t('urlChecker.inputPlaceholder')}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            error={error}
          />

          <View style={styles.btnRow}>
            <Button
              label={t('common.paste')}
              icon="clipboard-outline"
              variant="secondary"
              onPress={handlePaste}
              style={{ flex: 1 }}
            />
            <Button
              label={t('common.inspect')}
              icon="shield-outline"
              variant="primary"
              onPress={handleInspect}
              style={{ flex: 1.4 }}
            />
          </View>

          {(urlInput.length > 0 || result) ? (
            <Button
              label={t('common.clear')}
              icon="trash-outline"
              variant="ghost"
              onPress={handleClear}
              style={{ marginTop: SPACING.xs }}
            />
          ) : null}
        </Card>

        <Text style={[type.smallBold, { color: theme.textSecondary, marginBottom: SPACING.sm }]}>
          {t('urlChecker.samplesTitle')}
        </Text>
        <View style={styles.chipWrap}>
          {SAMPLE_URLS.map((sample) => (
            <TouchableOpacity
              key={sample.id}
              onPress={() => handleSample(sample.url)}
              accessibilityRole="button"
              style={[
                styles.chip,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  borderWidth: theme.borderWidth,
                },
              ]}
            >
              <Text style={[type.small, { color: theme.primary }]}>{t(sample.labelKey)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {result ? (
          <View style={{ marginTop: SPACING.lg }}>
            <RiskIndicator
              riskLevel={result.riskLevel}
              subtitle={t('risk.urlDisclaimer')}
            />

            {/* Plain-text submitted URL (never clickable!) */}
            <Card variant="muted" style={{ marginTop: SPACING.md }}>
              <Text style={[type.smallBold, { color: theme.primary, marginBottom: SPACING.xs }]}>
                {t('urlChecker.submittedLabel')}
              </Text>
              <Text style={[type.body, { color: theme.text }]} selectable>
                {result.submittedUrl}
              </Text>
            </Card>

            {/* Indicators */}
            <View style={{ marginTop: SPACING.md }}>
              <Text style={[type.h2, { color: theme.text, marginBottom: SPACING.sm }]}>
                {t('urlChecker.indicatorsHeading', { count: result.indicators.length })}
              </Text>

              {result.indicators.length === 0 ? (
                <Card variant="accent">
                  <Text style={[type.bodyBold, { color: theme.primary }]}>
                    {t('urlChecker.noIndicatorsTitle')}
                  </Text>
                  <Text style={[type.small, { color: theme.textSecondary, marginTop: SPACING.xs }]}>
                    {t('urlChecker.noIndicatorsBody')}
                  </Text>
                </Card>
              ) : (
                result.indicators.map((ind) => (
                  <Card key={ind.id} style={{ marginBottom: SPACING.sm }}>
                    <View style={styles.indicatorHeader}>
                      <Ionicons
                        name={ind.severity === 'high' ? 'warning' : 'alert-circle'}
                        size={20}
                        color={ind.severity === 'high' ? theme.riskHighText : theme.riskMedText}
                        style={{ marginRight: SPACING.sm }}
                      />
                      <Text style={[type.bodyBold, { color: theme.text, flex: 1 }]}>
                        {t(ind.titleKey)}
                      </Text>
                    </View>
                    {ind.detail ? (
                      <Text style={[type.smallBold, { color: theme.primary, marginTop: SPACING.xs }]} selectable>
                        {ind.detail}
                      </Text>
                    ) : null}
                    <Text style={[type.small, { color: theme.textSecondary, marginTop: SPACING.xs }]}>
                      {t(ind.explanationKey)}
                    </Text>
                  </Card>
                ))
              )}
            </View>

            {/* Next Steps */}
            <Card style={{ marginTop: SPACING.md }}>
              <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
                {t('urlChecker.nextStepsHeading')}
              </Text>
              {result.nextStepKeys.map((key) => (
                <View key={key} style={styles.bulletRow}>
                  <Ionicons name="checkmark-circle" size={18} color={theme.accent} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                  <Text style={[type.small, { color: theme.text, flex: 1 }]}>{t(key)}</Text>
                </View>
              ))}
            </Card>

            <Button
              label={t('common.openEmergency')}
              icon="medkit-outline"
              variant="outline"
              onPress={() => navigation.navigate('Emergency')}
              style={{ marginTop: SPACING.md }}
            />
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  btnRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
    justifyContent: 'center',
  },
  indicatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
