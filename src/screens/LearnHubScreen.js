import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Card from '../components/Card';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function LearnHubScreen({ navigation }) {
  const { theme, type, t } = useSettings();

  const items = [
    {
      route: 'KnowledgeCentre',
      icon: 'book-outline',
      title: t('nav.knowledgeCentre'),
      desc: t('home.knowledgeDesc'),
    },
    {
      route: 'Prevention',
      icon: 'shield-checkmark-outline',
      title: t('nav.prevention'),
      desc: t('home.preventionDesc'),
    },
    {
      route: 'Alerts',
      icon: 'notifications-outline',
      title: t('nav.alerts'),
      desc: t('home.alertsDesc'),
    },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('learnHub.title')}
        subtitle={t('learnHub.subtitle')}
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
          {t('learnHub.intro')}
        </Text>

        <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
          {t('learnHub.libraryHeading')}
        </Text>

        {items.map((item) => (
          <Card
            key={item.route}
            onPress={() => navigation.navigate(item.route)}
            accessibilityLabel={item.title}
            style={{ marginBottom: SPACING.md }}
          >
            <View style={styles.row}>
              <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
                <Ionicons name={item.icon} size={26} color={theme.primary} />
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

        <DisclaimerBanner
          tone="info"
          title={t('learnHub.tipTitle')}
          text={t('learnHub.tipBody')}
          style={{ marginTop: SPACING.sm }}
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
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  textWrap: { flex: 1, paddingRight: SPACING.xs },
});
