import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import InputField from '../components/InputField';
import EmptyState from '../components/EmptyState';
import { useSettings } from '../context/SettingsContext';
import { GUIDANCE_SCENARIOS } from '../data/guidanceScenarios';
import { searchGuidance } from '../logic/guidanceSearch';
import { RADII, SPACING } from '../theme/spacing';

export default function WhatShouldIDoScreen({ navigation }) {
  const { theme, type, t, pickLang } = useSettings();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState([]);

  const handleSearch = (textOverride) => {
    const target = typeof textOverride === 'string' ? textOverride : query;
    if (!target.trim()) {
      setHasSearched(false);
      setResults([]);
      return;
    }
    setHasSearched(true);
    setResults(searchGuidance(target, GUIDANCE_SCENARIOS));
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={t('nav.whatShouldIDo')}
        subtitle={t('common.offlineReady')}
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
        <Card style={{ marginBottom: SPACING.md }}>
          <InputField
            label={t('whatShouldIDo.inputLabel')}
            value={query}
            onChangeText={(val) => {
              setQuery(val);
              if (!val.trim()) {
                setHasSearched(false);
                setResults([]);
              }
            }}
            placeholder={t('whatShouldIDo.inputPlaceholder')}
            multiline
            minHeight={72}
          />
          <Button
            label={t('whatShouldIDo.searchBtn')}
            icon="search-outline"
            variant="primary"
            onPress={() => handleSearch()}
            style={{ marginTop: SPACING.md }}
          />
        </Card>

        <Text style={[type.smallBold, { color: theme.textSecondary, marginBottom: SPACING.sm }]}>
          {t('whatShouldIDo.examplesTitle')}
        </Text>
        <View style={styles.chipWrap}>
          {GUIDANCE_SCENARIOS.slice(0, 6).map((sc) => (
            <TouchableOpacity
              key={sc.id}
              onPress={() => {
                const promptText = pickLang(sc.samplePrompt);
                setQuery(promptText);
                handleSearch(promptText);
              }}
              accessibilityRole="button"
              style={[
                styles.chip,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  borderWidth: theme.borderWidth,
                },
              ]}
            >
              <Text style={[type.small, { color: theme.primary }]}>
                {pickLang(sc.samplePrompt)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginTop: SPACING.lg }}>
          {!hasSearched ? (
            <EmptyState
              icon="help-circle-outline"
              title={t('whatShouldIDo.emptyTitle')}
              description={t('whatShouldIDo.emptyDesc')}
            />
          ) : results.length === 0 ? (
            <View>
              <EmptyState
                title={t('whatShouldIDo.noMatchTitle')}
                description={t('whatShouldIDo.noMatchDesc')}
              />
              <Button
                label={t('common.openEmergency')}
                icon="medkit-outline"
                variant="emergency"
                onPress={() => navigation.navigate('Emergency')}
              />
            </View>
          ) : (
            results.map((sc) => (
              <Card key={sc.id} style={{ marginBottom: SPACING.md }}>
                <Text style={[type.caption, { color: theme.accent, fontWeight: '700' }]}>
                  {t('whatShouldIDo.resultCategory')}
                </Text>
                <Text style={[type.h2, { color: theme.primary, marginTop: 2 }]}>
                  {pickLang(sc.title)}
                </Text>

                <Text style={[type.smallBold, { color: theme.text, marginTop: SPACING.sm }]}>
                  {t('whatShouldIDo.explanationHeading')}
                </Text>
                <Text style={[type.small, { color: theme.textSecondary, marginTop: 2 }]}>
                  {pickLang(sc.explanation)}
                </Text>

                <Text style={[type.smallBold, { color: theme.successText, marginTop: SPACING.md, marginBottom: SPACING.xs }]}>
                  {t('common.recommendedActions')}
                </Text>
                {pickLang(sc.actions).map((a, idx) => (
                  <View key={`${idx}-${a.slice(0, 10)}`} style={styles.bulletRow}>
                    <Ionicons name="checkmark-circle" size={18} color={theme.successText} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                    <Text style={[type.small, { color: theme.text, flex: 1 }]}>{a}</Text>
                  </View>
                ))}

                <Text style={[type.smallBold, { color: theme.emergency, marginTop: SPACING.sm, marginBottom: SPACING.xs }]}>
                  {t('common.thingsToAvoid')}
                </Text>
                {pickLang(sc.avoid).map((a, idx) => (
                  <View key={`${idx}-${a.slice(0, 10)}`} style={styles.bulletRow}>
                    <Ionicons name="close-circle" size={18} color={theme.emergency} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
                    <Text style={[type.small, { color: theme.text, flex: 1 }]}>{a}</Text>
                  </View>
                ))}

                <View style={styles.btnRow}>
                  <Button
                    label={t('common.viewTopic')}
                    icon="book-outline"
                    variant="secondary"
                    onPress={() => navigation.navigate('FraudDetail', { topicId: sc.relatedTopicId })}
                    style={{ flex: 1 }}
                  />
                  <Button
                    label={t('common.openEmergency')}
                    icon="medkit-outline"
                    variant="outline"
                    onPress={() => navigation.navigate('Emergency')}
                    style={{ flex: 1 }}
                  />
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
  chipWrap: { gap: SPACING.xs },
  chip: {
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  btnRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
});
