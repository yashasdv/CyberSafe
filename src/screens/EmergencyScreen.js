import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { EMERGENCY_GUIDES } from '../data/emergencyGuides';
import { safeDial, safeOpenExternalUrl } from '../utils/linking';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function EmergencyScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();
  const [selectedId, setSelectedId] = useState(EMERGENCY_GUIDES[0].id);

  const activeGuide = EMERGENCY_GUIDES.find((g) => g.id === selectedId) || EMERGENCY_GUIDES[0];

  const handleCall1930 = () => {
    safeDial('1930', {
      title: t('common.dialErrorTitle'),
      message: t('common.dialErrorMsg'),
    });
  };

  const handleOpenPortal = () => {
    safeOpenExternalUrl('https://www.cybercrime.gov.in/', {
      title: t('common.linkErrorTitle'),
      message: t('common.linkErrorMsg'),
    });
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.emergency')}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + SPACING.xxl },
        ]}
      >
        <DisclaimerBanner
          tone="warning"
          title={t('emergency.disclaimerTitle')}
          text={t('emergency.disclaimerBody')}
          style={{ marginBottom: SPACING.md }}
        />

        {/* Quick Action Buttons */}
        <View style={styles.btnRow}>
          <Button
            label={t('emergency.call1930Btn')}
            icon="call"
            variant="emergency"
            onPress={handleCall1930}
            style={{ flex: 1 }}
          />
          <Button
            label={t('emergency.openPortalBtn')}
            icon="open-outline"
            variant="outline"
            onPress={handleOpenPortal}
            style={{ flex: 1 }}
          />
        </View>

        <Text style={[type.h2, { color: theme.primary, marginTop: SPACING.lg, marginBottom: SPACING.sm }]}>
          {t('emergency.selectPrompt')}
        </Text>

        {EMERGENCY_GUIDES.map((guide) => {
          const isSelected = guide.id === activeGuide.id;
          return (
            <TouchableOpacity
              key={guide.id}
              activeOpacity={0.8}
              onPress={() => setSelectedId(guide.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              style={[
                styles.selectorItem,
                {
                  backgroundColor: isSelected ? theme.accentSoft : theme.surface,
                  borderColor: isSelected ? theme.primary : theme.border,
                  borderWidth: isSelected ? 2 : theme.borderWidth,
                },
              ]}
            >
              <Ionicons
                name={guide.icon}
                size={20}
                color={isSelected ? theme.primary : theme.textSecondary}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={[isSelected ? type.bodyBold : type.body, { color: theme.text, flex: 1 }]}>
                {pickLang(guide.title)}
              </Text>
              <Ionicons
                name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                size={20}
                color={isSelected ? theme.primary : theme.textMuted}
              />
            </TouchableOpacity>
          );
        })}

        {/* Active Guide Details */}
        <Card style={{ marginTop: SPACING.lg }}>
          <Text style={[type.h1, { color: theme.primary, marginBottom: SPACING.sm }]}>
            {pickLang(activeGuide.title)}
          </Text>

          <Text style={[type.smallBold, { color: theme.textSecondary, marginBottom: SPACING.xs }]}>
            {activeGuide.isFinancial ? t('emergency.officialNote') : t('emergency.generalNote')}
          </Text>

          <Text style={[type.h2, { color: theme.text, marginTop: SPACING.xs, marginBottom: SPACING.sm }]}>
            {t('emergency.stepsHeading')}
          </Text>
          {pickLang(activeGuide.steps).map((step, idx) => (
            <View key={`${idx}-${step.slice(0, 12)}`} style={styles.stepRow}>
              <View style={[styles.stepBadge, { backgroundColor: theme.primary }]}>
                <Text style={[type.smallBold, { color: theme.primaryText }]}>{idx + 1}</Text>
              </View>
              <Text style={[type.small, { color: theme.text, flex: 1 }]}>{step}</Text>
            </View>
          ))}

          <Text style={[type.h2, { color: theme.emergency, marginTop: SPACING.md, marginBottom: SPACING.xs }]}>
            {t('emergency.avoidHeading')}
          </Text>
          {pickLang(activeGuide.avoid).map((line, idx) => (
            <View key={`${idx}-${line.slice(0, 12)}`} style={styles.bulletRow}>
              <Ionicons name="close-circle" size={18} color={theme.emergency} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
              <Text style={[type.small, { color: theme.text, flex: 1 }]}>{line}</Text>
            </View>
          ))}

          <Text style={[type.h2, { color: theme.primary, marginTop: SPACING.md, marginBottom: SPACING.xs }]}>
            {t('emergency.evidenceHeading')}
          </Text>
          {pickLang(activeGuide.evidence).map((line, idx) => (
            <View key={`${idx}-${line.slice(0, 12)}`} style={styles.bulletRow}>
              <Ionicons name="document-text-outline" size={18} color={theme.primary} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
              <Text style={[type.small, { color: theme.text, flex: 1 }]}>{line}</Text>
            </View>
          ))}
        </Card>

        <Button
          label={t('common.openHelpDirectory')}
          icon="call-outline"
          variant="secondary"
          onPress={() => navigation.navigate('HelpDirectory')}
          style={{ marginTop: SPACING.md }}
        />

        <Text style={[type.caption, { color: theme.textMuted, marginTop: SPACING.md }]}>
          {t('common.notAffiliated')}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  btnRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  selectorItem: {
    minHeight: TOUCH_TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  stepBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
    marginTop: 1,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
