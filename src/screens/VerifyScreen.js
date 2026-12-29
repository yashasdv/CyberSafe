import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import { useSettings } from '../context/SettingsContext';
import { VERIFY_GUIDES } from '../data/verifyGuides';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function VerifyScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState(VERIFY_GUIDES[0].id);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.verify')}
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
          {t('verify.intro')}
        </Text>

        {VERIFY_GUIDES.map((item) => {
          const isOpen = item.id === expandedId;
          return (
            <Card key={item.id} style={{ marginBottom: SPACING.sm, padding: 0, overflow: 'hidden' }}>
              <TouchableOpacity
                onPress={() => setExpandedId(isOpen ? null : item.id)}
                accessibilityRole="button"
                accessibilityState={{ expanded: isOpen }}
                style={styles.headerBtn}
              >
                <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
                  <Ionicons name={item.icon} size={22} color={theme.primary} />
                </View>
                <Text style={[type.h2, { color: theme.text, flex: 1 }]}>
                  {pickLang(item.title)}
                </Text>
                <Ionicons
                  name={isOpen ? 'chevron-up' : 'chevron-down'}
                  size={22}
                  color={theme.primary}
                />
              </TouchableOpacity>

              {isOpen ? (
                <View style={[styles.body, { borderTopColor: theme.border, borderTopWidth: 1 }]}>
                  <Text style={[type.smallBold, { color: theme.successText, marginBottom: SPACING.xs }]}>
                    {t('verify.stepsHeading')}
                  </Text>
                  {pickLang(item.steps).map((s, idx) => (
                    <View key={`${idx}-${s.slice(0, 10)}`} style={styles.bulletRow}>
                      <Ionicons name="checkmark-circle" size={18} color={theme.successText} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                      <Text style={[type.small, { color: theme.text, flex: 1 }]}>{s}</Text>
                    </View>
                  ))}

                  <Text style={[type.smallBold, { color: theme.riskMedText, marginTop: SPACING.sm, marginBottom: SPACING.xs }]}>
                    {t('verify.redFlagsHeading')}
                  </Text>
                  {pickLang(item.redFlags).map((f, idx) => (
                    <View key={`${idx}-${f.slice(0, 10)}`} style={styles.bulletRow}>
                      <Ionicons name="alert-circle" size={18} color={theme.riskMedText} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                      <Text style={[type.small, { color: theme.text, flex: 1 }]}>{f}</Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  headerBtn: {
    minHeight: TOUCH_TARGET + 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  body: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
