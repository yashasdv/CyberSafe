import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { HELP_DIRECTORY } from '../data/helpDirectory';
import { safeDial, safeOpenExternalUrl } from '../utils/linking';
import { RADII, SPACING } from '../theme/spacing';

export default function HelpDirectoryScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();

  const handleAction = (item) => {
    if (item.type === 'phone') {
      safeDial(item.value, {
        title: t('common.dialErrorTitle'),
        message: t('common.dialErrorMsg'),
      });
    } else {
      safeOpenExternalUrl(item.value, {
        title: t('common.linkErrorTitle'),
        message: `${t('common.linkErrorMsg')}\n\n${item.value}`,
      });
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.helpDirectory')}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + SPACING.xxl },
        ]}
      >
        <Text style={[type.body, { color: theme.textSecondary, marginBottom: SPACING.md }]}>
          {t('helpDir.intro')}
        </Text>

        {HELP_DIRECTORY.map((item) => (
          <Card key={item.id} style={{ marginBottom: SPACING.md }}>
            <View style={styles.row}>
              <View
                style={[
                  styles.iconWrap,
                  { backgroundColor: item.type === 'phone' ? theme.emergencySoft : theme.accentSoft },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={item.type === 'phone' ? theme.emergency : theme.primary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[type.h2, { color: theme.text }]}>{pickLang(item.title)}</Text>
                <Text
                  style={[
                    type.smallBold,
                    { color: item.type === 'phone' ? theme.emergency : theme.accent, marginTop: 2 },
                  ]}
                  selectable
                >
                  {pickLang(item.badge)}
                </Text>
              </View>
            </View>

            <Text style={[type.smallBold, { color: theme.primary, marginTop: SPACING.md }]}>
              {t('helpDir.purposeLabel')}
            </Text>
            <Text style={[type.small, { color: theme.text, marginTop: 2 }]}>
              {pickLang(item.description)}
            </Text>

            {item.type === 'url' ? (
              <Text style={[type.caption, { color: theme.textMuted, marginTop: SPACING.xs }]} selectable>
                {item.value}
              </Text>
            ) : null}

            <Button
              label={
                item.type === 'phone'
                  ? t('helpDir.actionDial', { number: item.value })
                  : t('helpDir.actionOpen')
              }
              icon={item.type === 'phone' ? 'call' : 'open-outline'}
              variant={item.type === 'phone' ? 'emergency' : 'primary'}
              onPress={() => handleAction(item)}
              style={{ marginTop: SPACING.md }}
            />
          </Card>
        ))}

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
  scroll: { padding: SPACING.lg },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
});
