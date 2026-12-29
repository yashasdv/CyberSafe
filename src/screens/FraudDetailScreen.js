import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { useSettings } from '../context/SettingsContext';
import { FRAUD_TOPICS } from '../data/fraudTopics';
import { speakText, stopSpeaking } from '../utils/speech';
import { SPACING } from '../theme/spacing';

export default function FraudDetailScreen({ navigation, route }) {
  const { theme, type, t, pickLang, language, voiceEnabled } = useSettings();
  const insets = useSafeAreaInsets();
  const [speaking, setSpeaking] = useState(false);

  const topic = FRAUD_TOPICS.find((item) => item.id === route?.params?.topicId) || FRAUD_TOPICS[0];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleToggleSpeech = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const textToRead = [
      pickLang(topic.title),
      pickLang(topic.whatIsIt),
      pickLang(topic.howItHappens),
      ...(pickLang(topic.prevention) || []),
    ].join('. ');
    setSpeaking(true);
    speakText(
      textToRead,
      language,
      () => setSpeaking(false),
      () => {
        setSpeaking(false);
        Alert.alert(t('common.listen'), t('common.voiceUnavailable'));
      }
    );
  };

  const renderBullets = (items, iconName, iconColor) =>
    (items || []).map((line, i) => (
      <View key={`${i}-${line.slice(0, 12)}`} style={styles.bulletRow}>
        <Ionicons name={iconName} size={18} color={iconColor} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
        <Text style={[type.small, { color: theme.text, flex: 1 }]}>{line}</Text>
      </View>
    ));

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Header
        title={pickLang(topic.title)}
        subtitle={t('nav.knowledgeCentre')}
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
            {t('knowledge.sections.whatIsIt')}
          </Text>
          <Text style={[type.body, { color: theme.text }]}>{pickLang(topic.whatIsIt)}</Text>
        </Card>

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.xs }]}>
            {t('knowledge.sections.howItHappens')}
          </Text>
          <Text style={[type.body, { color: theme.text }]}>{pickLang(topic.howItHappens)}</Text>
        </Card>

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.primary, marginBottom: SPACING.xs }]}>
            {t('knowledge.sections.howScammersApproach')}
          </Text>
          <Text style={[type.body, { color: theme.text }]}>{pickLang(topic.howScammersApproach)}</Text>
        </Card>

        <DisclaimerBanner
          tone="warning"
          title={t('common.educationalExample')}
          text={pickLang(topic.exampleText)}
          style={{ marginBottom: SPACING.sm }}
        />

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.riskMedText, marginBottom: SPACING.sm }]}>
            {t('knowledge.sections.warningSigns')}
          </Text>
          {renderBullets(pickLang(topic.warningSigns), 'alert-circle', theme.riskMedText)}
        </Card>

        <Card style={{ marginBottom: SPACING.sm }}>
          <Text style={[type.h2, { color: theme.successText, marginBottom: SPACING.sm }]}>
            {t('knowledge.sections.prevention')}
          </Text>
          {renderBullets(pickLang(topic.prevention), 'checkmark-circle', theme.successText)}
        </Card>

        <Card style={{ marginBottom: SPACING.md }}>
          <Text style={[type.h2, { color: theme.emergency, marginBottom: SPACING.sm }]}>
            {t('knowledge.sections.ifVictim')}
          </Text>
          {renderBullets(pickLang(topic.ifVictim), 'medkit', theme.emergency)}
        </Card>

        <Text style={[type.small, { color: theme.textSecondary, marginBottom: SPACING.sm }]}>
          {t('knowledge.emergencyPrompt')}
        </Text>
        <View style={styles.btnRow}>
          <Button
            label={t('common.openEmergency')}
            icon="medkit-outline"
            variant="emergency"
            onPress={() => navigation.navigate('Emergency')}
            style={{ flex: 1 }}
          />
          <Button
            label={t('common.openVerify')}
            icon="checkmark-done-outline"
            variant="outline"
            onPress={() => navigation.navigate('Verify')}
            style={{ flex: 1 }}
          />
        </View>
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
  btnRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
});
