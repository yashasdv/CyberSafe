import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function CheckHubScreen({ navigation }) {
  const { theme, type, t } = useSettings();

  const inspectionTools = [
    {
      route: 'MessageAnalyzer',
      icon: 'chatbox-ellipses-outline',
      title: t('nav.messageAnalyzer'),
      desc: t('home.messageToolDesc'),
      variant: 'accent',
    },
    {
      route: 'URLChecker',
      icon: 'link-outline',
      title: t('nav.urlChecker'),
      desc: t('home.urlToolDesc'),
      variant: 'accent',
    },
  ];

  const verifyTools = [
    {
      route: 'WhatShouldIDo',
      icon: 'help-circle-outline',
      title: t('nav.whatShouldIDo'),
      desc: t('home.whatShouldIDoDesc'),
    },
    {
      route: 'Verify',
      icon: 'checkmark-done-circle-outline',
      title: t('nav.verify'),
      desc: t('home.verifyDesc'),
    },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('checkHub.title')}
        subtitle={t('checkHub.subtitle')}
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
          {t('checkHub.intro')}
        </Text>

        <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
          {t('checkHub.toolsHeading')}
        </Text>
        {inspectionTools.map((item) => (
          <Card
            key={item.route}
            variant={item.variant}
            onPress={() => navigation.navigate(item.route)}
            accessibilityLabel={item.title}
            style={{ marginBottom: SPACING.md }}
          >
            <View style={styles.row}>
              <View style={[styles.iconWrapLg, { backgroundColor: theme.primary }]}>
                <Ionicons name={item.icon} size={26} color={theme.primaryText} />
              </View>
              <View style={styles.textWrap}>
                <Text style={[type.h2, { color: theme.primary }]}>{item.title}</Text>
                <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                  {item.desc}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color={theme.primary} />
            </View>
          </Card>
        ))}

        <Text style={[type.h2, { color: theme.primary, marginTop: SPACING.sm, marginBottom: SPACING.sm }]}>
          {t('checkHub.verifyHeading')}
        </Text>
        {verifyTools.map((item) => (
          <Card
            key={item.route}
            onPress={() => navigation.navigate(item.route)}
            accessibilityLabel={item.title}
            style={{ marginBottom: SPACING.sm }}
          >
            <View style={styles.row}>
              <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
                <Ionicons name={item.icon} size={24} color={theme.primary} />
              </View>
              <View style={styles.textWrap}>
                <Text style={[type.bodyBold, { color: theme.text }]}>{item.title}</Text>
                <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                  {item.desc}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
            </View>
          </Card>
        ))}

        <DisclaimerBanner
          tone="privacy"
          title={t('checkHub.tipTitle')}
          text={t('checkHub.tipBody')}
          style={{ marginTop: SPACING.md }}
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
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrapLg: {
    width: 52,
    height: 52,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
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
