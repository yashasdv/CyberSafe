import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { useSettings } from '../context/SettingsContext';
import { PREVENTION_GUIDES } from '../data/preventionGuides';
import { speakText, stopSpeaking } from '../utils/speech';
import { SPACING } from '../theme/spacing';

export default function PreventionDetailScreen({ navigation, route }) {
  const { theme, type, t, pickLang, language, voiceEnabled } = useSettings();
  const insets = useSafeAreaInsets();
  const [speaking, setSpeaking] = useState(false);

  const guide = PREVENTION_GUIDES.find((g) => g.id === route?.params?.guideId) || PREVENTION_GUIDES[0];

  useEffect(() => () => stopSpeaking(), []);

  const handleToggleSpeech = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const text = [
      pickLang(guide.title),
      pickLang(guide.intro),
      ...(pickLang(guide.practices) || []),
    ].join('. ');
    setSpeaking(true);
    speakText(
      text,
      language,
      () => setSpeaking(false),
      () => {
        setSpeaking(false);
        Alert.alert(t('common.listen'), t('common.voiceUnavailable'));
      }
    );
  };

  const renderList = (items, iconName, color) =>
    (items || []).map((item, idx) => (
      <View key={`${idx}-${item.slice(0, 12)}`} style={styles.bulletRow}>
        <Ionicons name={iconName} size={18} color={color} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
        <Text style={[type.small, { color: theme.text, flex: 1 }]}>{item}</Text>
      </View>
    ));

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={pickLang(guide.title)}
        subtitle={t('nav.prevention')}
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + SPACING.xxl },
        ]}
      >
        {voiceEnabled ? (
          <Button
            label={speaking ? t('common.stopListening') : t('common.listen')}
            icon={speaking ? 'stop-circle-outline' : 'volume-high-outline'}
            variant="secondary"
            onPress={handleToggleSpeech}
            style={{ marginBottom: SPACING.md }}
          />
        ) : null}

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.xs }]}>
            {t('prevention.sections.intro')}
          </Text>
          <Text style={[type.body, { color: theme.text }]}>{pickLang(guide.intro)}</Text>
        </Card>

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.sm }]}>
            {t('prevention.sections.practices')}
          </Text>
          {renderList(pickLang(guide.practices), 'shield-checkmark', theme.accent)}
        </Card>

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.successText, marginBottom: SPACING.sm }]}>
            {t('prevention.sections.dos')}
          </Text>
          {renderList(pickLang(guide.dos), 'checkmark-circle', theme.successText)}
        </Card>

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.emergency, marginBottom: SPACING.sm }]}>
            {t('prevention.sections.donts')}
          </Text>
          {renderList(pickLang(guide.donts), 'close-circle', theme.emergency)}
        </Card>

        <Card variant="accent">
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.xs }]}>
            {t('prevention.sections.examples')}
          </Text>
          {renderList(pickLang(guide.examples), 'bulb-outline', theme.primary)}
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: SPACING.lg },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
});
