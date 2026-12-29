import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { safeDial, safeOpenExternalUrl } from '../utils/linking';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function HelpHubScreen({ navigation }) {
  const { theme, type, t } = useSettings();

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
        title={t('helpHub.title')}
        subtitle={t('helpHub.subtitle')}
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            accessibilityRole="button"
            accessibilityLabel={t('home.settingsBtn')}
            style={styles.settingsBtn}
          >
            <Ionicons name="settings-outline" size={24} color={theme.primaryText} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[type.body, { color: theme.textSecondary, marginBottom: SPACING.md }]}>
          {t('helpHub.intro')}
        </Text>

        <Text style={[type.h2, { color: theme.emergency, marginBottom: SPACING.sm }]}>
          {t('helpHub.urgentHeading')}
        </Text>

        <Card variant="emergency" style={{ marginBottom: SPACING.lg }}>
          <View style={styles.emergencyHeader}>
            <Ionicons name="alert-circle" size={26} color={theme.emergency} style={{ marginRight: SPACING.sm }} />
            <Text style={[type.h2, { color: theme.emergency, flex: 1 }]}>
              {t('home.emergencyTitle')}
            </Text>
          </View>
          <Text style={[type.small, { color: theme.text, marginTop: SPACING.xs, marginBottom: SPACING.md }]}>
            {t('home.emergencySubtitle')}
          </Text>
          <View style={styles.btnRow}>
            <Button
              label={t('home.call1930')}
              icon="call"
              variant="emergency"
              onPress={handleCall1930}
              style={{ flex: 1 }}
            />
            <Button
              label={t('home.reportPortal')}
              icon="open-outline"
              variant="outline"
              onPress={handleOpenPortal}
              style={{ flex: 1 }}
            />
          </View>
        </Card>

        <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
          {t('helpHub.guidesHeading')}
        </Text>

        <Card
          onPress={() => navigation.navigate('Emergency')}
          accessibilityLabel={t('nav.emergency')}
          style={{ marginBottom: SPACING.sm }}
        >
          <View style={styles.row}>
            <View style={[styles.iconWrap, { backgroundColor: theme.emergencySoft }]}>
              <Ionicons name="medkit-outline" size={24} color={theme.emergency} />
            </View>
            <View style={styles.textWrap}>
              <Text style={[type.h2, { color: theme.text }]}>{t('nav.emergency')}</Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('home.emergencyCardDesc')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={theme.textMuted} />
          </View>
        </Card>

        <Card
          onPress={() => navigation.navigate('HelpDirectory')}
          accessibilityLabel={t('nav.helpDirectory')}
          style={{ marginBottom: SPACING.md }}
        >
          <View style={styles.row}>
            <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
              <Ionicons name="call-outline" size={24} color={theme.primary} />
            </View>
            <View style={styles.textWrap}>
              <Text style={[type.h2, { color: theme.text }]}>{t('nav.helpDirectory')}</Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('home.helpDirDesc')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={theme.textMuted} />
          </View>
        </Card>

        <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
          {t('helpHub.extraHelpHeading')}
        </Text>

        <Card
          onPress={() => navigation.navigate('WhatShouldIDo')}
          accessibilityLabel={t('nav.whatShouldIDo')}
          style={{ marginBottom: SPACING.md }}
        >
          <View style={styles.row}>
            <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
              <Ionicons name="help-circle-outline" size={24} color={theme.primary} />
            </View>
            <View style={styles.textWrap}>
              <Text style={[type.bodyBold, { color: theme.text }]}>{t('nav.whatShouldIDo')}</Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('home.whatShouldIDoDesc')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
          </View>
        </Card>

        <DisclaimerBanner
          tone="info"
          title={t('common.disclaimer')}
          text={t('common.notAffiliated')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  settingsBtn: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },
  emergencyHeader: { flexDirection: 'row', alignItems: 'center' },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  textWrap: { flex: 1, paddingRight: SPACING.xs },
});
