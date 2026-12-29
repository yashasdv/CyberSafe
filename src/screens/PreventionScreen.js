import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';
import { useSettings } from '../context/SettingsContext';
import { PREVENTION_GUIDES } from '../data/preventionGuides';
import { RADII, SPACING } from '../theme/spacing';

export default function PreventionScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PREVENTION_GUIDES;
    return PREVENTION_GUIDES.filter((g) => {
      const hay = `${g.title.en} ${g.title.kn} ${g.intro.en} ${g.intro.kn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.prevention')}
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
          placeholder={t('prevention.searchPlaceholder')}
        />

        <View style={{ marginTop: SPACING.md }}>
          {filtered.length === 0 ? (
            <EmptyState
              title={t('common.noResultsTitle')}
              description={t('common.noResultsDesc')}
            />
          ) : (
            filtered.map((guide) => (
              <Card
                key={guide.id}
                onPress={() => navigation.navigate('PreventionDetail', { guideId: guide.id })}
                accessibilityLabel={pickLang(guide.title)}
                style={{ marginBottom: SPACING.sm }}
              >
                <View style={styles.row}>
                  <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
                    <Ionicons name={guide.icon} size={22} color={theme.primary} />
                  </View>
                  <View style={{ flex: 1, paddingRight: SPACING.xs }}>
                    <Text style={[type.bodyBold, { color: theme.text }]}>
                      {pickLang(guide.title)}
                    </Text>
                    <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                      {pickLang(guide.intro)}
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
