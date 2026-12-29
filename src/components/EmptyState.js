import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { SPACING } from '../theme/spacing';

export default function EmptyState({ icon = 'search-outline', title, description }) {
  const { theme, type } = useSettings();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: theme.accentSoft, borderColor: theme.accentBorder, borderWidth: theme.borderWidth },
        ]}
      >
        <Ionicons name={icon} size={30} color={theme.primary} />
      </View>
      <Text style={[type.h2, { color: theme.text, textAlign: 'center', marginTop: SPACING.md }]}>
        {title}
      </Text>
      {description ? (
        <Text style={[type.small, { color: theme.textSecondary, textAlign: 'center', marginTop: SPACING.xs }]}>
          {description}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
