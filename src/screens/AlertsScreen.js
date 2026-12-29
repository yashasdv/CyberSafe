import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { fetchAdvisories, getAdvisoryCategories } from '../services/advisoryService';
import { RADII, SPACING } from '../theme/spacing';

export default function AlertsScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('ALL');

  useEffect(() => {
    fetchAdvisories().then((res) => setItems(res.items || []));
  }, []);

  const categories = ['ALL', ...getAdvisoryCategories(items)];
  const visible = activeCategory === 'ALL' ? items : items.filter((a) => a.category === activeCategory);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.alerts')}
        subtitle={t('common.offlineReady')}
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
          title={t('alerts.bannerTitle')}
          text={t('alerts.bannerBody')}
          style={{ marginBottom: SPACING.md }}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setActiveCategory(cat)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.primary : theme.surface,
                    borderColor: active ? theme.primary : theme.border,
                    borderWidth: theme.borderWidth,
                  },
                ]}
              >
                <Text style={[type.smallBold, { color: active ? theme.primaryText : theme.text }]}>
                  {cat === 'ALL' ? t('alerts.allFilter') : cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={{ marginTop: SPACING.md }}>
          {visible.map((item) => (
            <Card key={item.id} style={{ marginBottom: SPACING.md }}>
              <View style={[styles.badge, { backgroundColor: theme.riskMedBg, borderColor: theme.riskMedBorder }]}>
                <Ionicons name="information-circle-outline" size={16} color={theme.riskMedText} style={{ marginRight: 4 }} />
                <Text style={[type.caption, { color: theme.riskMedText, fontWeight: '700' }]}>
                  {t('alerts.sampleBadge')}
                </Text>
              </View>

              <Text style={[type.h2, { color: theme.text, marginTop: SPACING.sm }]}>
                {pickLang(item.title)}
              </Text>
              <Text style={[type.small, { color: theme.textSecondary, marginTop: SPACING.xs }]}>
                {pickLang(item.description)}
              </Text>

              <View style={[styles.metaBox, { backgroundColor: theme.surfaceAlt, borderColor: theme.border }]}>
                <Text style={[type.caption, { color: theme.textSecondary }]}>
                  <Text style={{ fontWeight: '700' }}>{t('alerts.dateFieldLabel')} </Text>
                  {pickLang(item.statusLabel)}
                </Text>
                <Text style={[type.caption, { color: theme.textSecondary, marginTop: 2 }]}>
                  <Text style={{ fontWeight: '700' }}>{t('alerts.sourceFieldLabel')} </Text>
                  {pickLang(item.source)}
                </Text>
              </View>

              <Text style={[type.smallBold, { color: theme.primary, marginTop: SPACING.sm, marginBottom: SPACING.xs }]}>
                {t('alerts.precautionsHeading')}
              </Text>
              {pickLang(item.precautions).map((p, idx) => (
                <View key={`${idx}-${p.slice(0, 10)}`} style={styles.bulletRow}>
                  <Ionicons name="checkmark-circle" size={16} color={theme.successText} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                  <Text style={[type.small, { color: theme.text, flex: 1 }]}>{p}</Text>
                </View>
              ))}

              {item.relatedTopicId ? (
                <Button
                  label={t('common.viewTopic')}
                  icon="book-outline"
                  variant="secondary"
                  onPress={() => navigation.navigate('FraudDetail', { topicId: item.relatedTopicId })}
                  style={{ marginTop: SPACING.sm }}
                />
              ) : null}
            </Card>
          ))}
        </View>

        <Text style={[type.caption, { color: theme.textMuted, marginTop: SPACING.sm }]}>
          {t('alerts.futureNote')}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  filterRow: { gap: SPACING.sm, paddingVertical: SPACING.xs },
  chip: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  metaBox: {
    borderWidth: 1,
    borderRadius: RADII.sm,
    padding: SPACING.sm,
    marginTop: SPACING.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
