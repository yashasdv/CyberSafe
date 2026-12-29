import React, { useState } from 'react';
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
import HighlightedText from '../components/HighlightedText';
import { useSettings } from '../context/SettingsContext';
import { SAMPLE_MESSAGES } from '../data/detectionRules';
import { analyzeMessage } from '../logic/messageAnalyzer';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function MessageAnalyzerScreen({ navigation }) {
  const { theme, type, t } = useSettings();
  const insets = useSafeAreaInsets();

  // Privacy-first: held ONLY in volatile React state; never persisted to AsyncStorage or logs.
  const [messageText, setMessageText] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    const analysis = analyzeMessage(messageText);
    if (analysis.isEmpty) {
      setError(t('messageAnalyzer.emptyError'));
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
        setMessageText(clip);
        setError('');
      }
    } catch {
      Alert.alert(t('common.privacyNote'), t('common.pasteUnavailable'));
    }
  };

  const handleClear = () => {
    setMessageText('');
    setError('');
    setResult(null);
  };

  const handleSample = (sampleText) => {
    setMessageText(sampleText);
    setError('');
    setResult(analyzeMessage(sampleText));
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.messageAnalyzer')}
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
          tone="privacy"
          title={t('messageAnalyzer.privacyTitle')}
          text={t('messageAnalyzer.privacyBody')}
          style={{ marginBottom: SPACING.md }}
        />

        <Card style={{ marginBottom: SPACING.md }}>
          <InputField
            label={t('messageAnalyzer.inputLabel')}
            value={messageText}
            onChangeText={(val) => {
              setMessageText(val);
              if (error) setError('');
            }}
            placeholder={t('messageAnalyzer.inputPlaceholder')}
            multiline
            minHeight={130}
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
              label={t('common.analyze')}
              icon="search-outline"
              variant="primary"
              onPress={handleAnalyze}
              style={{ flex: 1.4 }}
            />
          </View>

          {(messageText.length > 0 || result) ? (
            <Button
              label={t('messageAnalyzer.clearAndReset')}
              icon="trash-outline"
              variant="ghost"
              onPress={handleClear}
              style={{ marginTop: SPACING.xs }}
            />
          ) : null}
        </Card>

        {/* Educational Sample Chips */}
        <Text style={[type.smallBold, { color: theme.textSecondary, marginBottom: SPACING.sm }]}>
          {t('messageAnalyzer.samplesTitle')}
        </Text>
        <View style={styles.chipWrap}>
          {SAMPLE_MESSAGES.map((sample) => (
            <TouchableOpacity
              key={sample.id}
              onPress={() => handleSample(sample.text)}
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

        {/* Results */}
        {result ? (
          <View style={{ marginTop: SPACING.lg }}>
            <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
              {t('messageAnalyzer.resultHeading')}
            </Text>

            <RiskIndicator
              riskLevel={result.riskLevel}
              subtitle={t('risk.messageDisclaimer')}
            />

            {/* Highlighted Text */}
            <Card style={{ marginTop: SPACING.md }}>
              <Text style={[type.smallBold, { color: theme.primary, marginBottom: SPACING.sm }]}>
                {t('messageAnalyzer.highlightedHeading')}
              </Text>
              <HighlightedText text={messageText} matches={result.allMatches} />
            </Card>

            {/* Indicators */}
            <View style={{ marginTop: SPACING.md }}>
              <Text style={[type.h2, { color: theme.text, marginBottom: SPACING.sm }]}>
                {t('messageAnalyzer.indicatorsHeading', { count: result.indicators.length })}
              </Text>

              {result.indicators.length === 0 ? (
                <Card variant="accent">
                  <Text style={[type.bodyBold, { color: theme.primary }]}>
                    {t('messageAnalyzer.noIndicatorsTitle')}
                  </Text>
                  <Text style={[type.small, { color: theme.textSecondary, marginTop: SPACING.xs }]}>
                    {t('messageAnalyzer.noIndicatorsBody')}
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
                    <Text style={[type.small, { color: theme.textSecondary, marginTop: SPACING.xs }]}>
                      {t(ind.explanationKey)}
                    </Text>
                    <Text style={[type.smallBold, { color: theme.primary, marginTop: SPACING.xs }]}>
                      {t('messageAnalyzer.whySuspicious')}
                    </Text>
                    <Text style={[type.small, { color: theme.text }]}>
                      {t(ind.whySuspiciousKey)}
                    </Text>
                  </Card>
                ))
              )}
            </View>

            {/* Extracted URLs (Plain Text ONLY — Never auto-opened) */}
            {result.extractedUrls.length > 0 ? (
              <Card variant="muted" style={{ marginTop: SPACING.md }}>
                <Text style={[type.smallBold, { color: theme.primary }]}>
                  {t('messageAnalyzer.detectedUrlsHeading')}
                </Text>
                <Text style={[type.caption, { color: theme.textSecondary, marginTop: 2, marginBottom: SPACING.sm }]}>
                  {t('messageAnalyzer.detectedUrlsNote')}
                </Text>
                {result.extractedUrls.map((url) => (
                  <View
                    key={url}
                    style={[
                      styles.urlBox,
                      { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: theme.borderWidth },
                    ]}
                  >
                    <Text style={[type.small, { color: theme.text }]} selectable>
                      {url}
                    </Text>
                    <Button
                      label={t('messageAnalyzer.inspectLinkBtn')}
                      icon="shield-outline"
                      variant="secondary"
                      onPress={() => navigation.navigate('URLChecker', { initialUrl: url })}
                      style={{ marginTop: SPACING.sm }}
                    />
                  </View>
                ))}
              </Card>
            ) : null}

            {/* Recommended Actions */}
            <Card style={{ marginTop: SPACING.md }}>
              <Text style={[type.h2, { color: theme.successText, marginBottom: SPACING.sm }]}>
                {t('common.recommendedActions')}
              </Text>
              {result.recommendedActionKeys.map((key) => (
                <View key={key} style={styles.bulletRow}>
                  <Ionicons name="checkmark-circle" size={18} color={theme.successText} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                  <Text style={[type.small, { color: theme.text, flex: 1 }]}>{t(key)}</Text>
                </View>
              ))}
            </Card>

            {/* Things to Avoid */}
            <Card style={{ marginTop: SPACING.sm }}>
              <Text style={[type.h2, { color: theme.emergency, marginBottom: SPACING.sm }]}>
                {t('common.thingsToAvoid')}
              </Text>
              {result.avoidActionKeys.map((key) => (
                <View key={key} style={styles.bulletRow}>
                  <Ionicons name="close-circle" size={18} color={theme.emergency} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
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
  urlBox: {
    borderRadius: RADII.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
