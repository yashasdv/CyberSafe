import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import { useSettings } from '../context/SettingsContext';
import { FRAUD_TOPICS } from '../data/fraudTopics';
import { RADII, SPACING } from '../theme/spacing';

export default function KnowledgeCentreScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FRAUD_TOPICS;
    return FRAUD_TOPICS.filter((topic) => {
      const hay = `${topic.title.en} ${topic.title.kn} ${topic.summary.en} ${topic.summary.kn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.knowledgeCentre')}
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
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder={t('knowledge.searchPlaceholder')}
        />

        <View style={{ marginTop: SPACING.md }}>
          {filtered.length === 0 ? (
            <EmptyState
              title={t('common.noResultsTitle')}
              description={t('common.noResultsDesc')}
            />
          ) : (
            filtered.map((topic) => (
              <Card
                key={topic.id}
                onPress={() => navigation.navigate('FraudDetail', { topicId: topic.id })}
                accessibilityLabel={pickLang(topic.title)}
                style={{ marginBottom: SPACING.sm }}
              >
                <View style={styles.row}>
                  <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
                    <Ionicons name={topic.icon} size={22} color={theme.primary} />
                  </View>
                  <View style={{ flex: 1, paddingRight: SPACING.xs }}>
                    <Text style={[type.bodyBold, { color: theme.text }]}>
                      {pickLang(topic.title)}
                    </Text>
                    <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                      {pickLang(topic.summary)}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
                </View>
              </Card>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  row: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
});
