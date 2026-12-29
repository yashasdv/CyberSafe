import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { useSettings } from '../context/SettingsContext';
import { safeDial, safeOpenExternalUrl } from '../utils/linking';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function HomeScreen({ navigation, onSwitchTab }) {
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

  const hubs = [
    {
      tabKey: 'check',
      icon: 'search-circle-outline',
      title: t('home.goCheckTitle'),
      desc: t('home.goCheckDesc'),
    },
    {
      tabKey: 'learn',
      icon: 'book-outline',
      title: t('home.goLearnTitle'),
      desc: t('home.goLearnDesc'),
    },
    {
      tabKey: 'help',
      icon: 'medkit-outline',
      title: t('home.goHelpTitle'),
      desc: t('home.goHelpDesc'),
    },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        isHome
        title={t('app.name')}
        subtitle={t('app.tagline')}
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
        <Text style={[type.small, { color: theme.textSecondary, marginBottom: SPACING.md }]}>
          {t('app.welcome')}
        </Text>

        {/* Primary Quick Actions — Flagship Analyzers */}
        <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
          {t('home.primaryTools')}
        </Text>

        <Card
          variant="accent"
          onPress={() => navigation.navigate('MessageAnalyzer')}
          accessibilityLabel={t('nav.messageAnalyzer')}
          style={{ marginBottom: SPACING.sm }}
        >
          <View style={styles.primaryRow}>
            <View style={[styles.primaryIconWrap, { backgroundColor: theme.primary }]}>
              <Ionicons name="chatbox-ellipses-outline" size={26} color={theme.primaryText} />
            </View>
            <View style={styles.cardTextWrap}>
              <Text style={[type.h2, { color: theme.primary }]}>{t('nav.messageAnalyzer')}</Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('home.messageToolDesc')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={theme.primary} />
          </View>
        </Card>

        <Card
          variant="accent"
          onPress={() => navigation.navigate('URLChecker')}
          accessibilityLabel={t('nav.urlChecker')}
          style={{ marginBottom: SPACING.lg }}
        >
          <View style={styles.primaryRow}>
            <View style={[styles.primaryIconWrap, { backgroundColor: theme.primaryLight }]}>
              <Ionicons name="link-outline" size={26} color={theme.primaryText} />
            </View>
            <View style={styles.cardTextWrap}>
              <Text style={[type.h2, { color: theme.primary }]}>{t('nav.urlChecker')}</Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                {t('home.urlToolDesc')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={theme.primary} />
          </View>
        </Card>

        {/* Urgent Emergency Card */}
        <Card variant="emergency" style={{ marginBottom: SPACING.xl }}>
          <View style={styles.emergencyHeader}>
            <Ionicons name="alert-circle" size={24} color={theme.emergency} style={{ marginRight: SPACING.sm }} />
            <Text style={[type.h2, { color: theme.emergency, flex: 1 }]}>
              {t('home.emergencyTitle')}
            </Text>
          </View>
          <Text style={[type.small, { color: theme.text, marginTop: SPACING.xs, marginBottom: SPACING.md }]}>
            {t('home.emergencySubtitle')}
          </Text>
          <View style={styles.emergencyButtons}>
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

        {/* Simple 3-Dashboard Directory */}
        <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
          {t('home.browseDashboards')}
        </Text>

        {hubs.map((hub) => (
          <Card
            key={hub.tabKey}
            onPress={() => onSwitchTab && onSwitchTab(hub.tabKey)}
            accessibilityLabel={hub.title}
            style={{ marginBottom: SPACING.sm }}
          >
            <View style={styles.hubRow}>
              <View style={[styles.hubIconWrap, { backgroundColor: theme.accentSoft }]}>
                <Ionicons name={hub.icon} size={24} color={theme.primary} />
              </View>
              <View style={styles.cardTextWrap}>
                <Text style={[type.bodyBold, { color: theme.text }]}>{hub.title}</Text>
                <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                  {hub.desc}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
            </View>
          </Card>
        ))}

        {/* Privacy Footer */}
        <View style={styles.footer}>
          <Ionicons name="lock-closed-outline" size={16} color={theme.textMuted} style={{ marginRight: SPACING.xs }} />
          <Text style={[type.caption, { color: theme.textMuted, flex: 1 }]}>
            {t('home.privacyFooter')}
          </Text>
        </View>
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
  primaryRow: { flexDirection: 'row', alignItems: 'center' },
  primaryIconWrap: {
    width: 52,
    height: 52,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  hubRow: { flexDirection: 'row', alignItems: 'center' },
  hubIconWrap: {
    width: 46,
    height: 46,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  cardTextWrap: { flex: 1, paddingRight: SPACING.xs },
  emergencyHeader: { flexDirection: 'row', alignItems: 'center' },
  emergencyButtons: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.xs,
  },
});
