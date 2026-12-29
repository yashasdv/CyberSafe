import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING } from '../theme/spacing';

export default function DisclaimerBanner({
  title,
  text,
  tone = 'info', // 'info' | 'warning' | 'privacy'
  style,
}) {
  const { theme, type } = useSettings();

  const palette = {
    info: {
      bg: theme.accentSoft,
      border: theme.accentBorder,
      fg: theme.primary,
      icon: 'information-circle-outline',
    },
    privacy: {
      bg: theme.surfaceAlt,
      border: theme.borderStrong,
      fg: theme.primary,
      icon: 'lock-closed-outline',
    },
    warning: {
      bg: theme.riskMedBg,
      border: theme.riskMedBorder,
      fg: theme.riskMedText,
      icon: 'alert-circle-outline',
    },
  }[tone] || {
    bg: theme.accentSoft,
    border: theme.accentBorder,
    fg: theme.primary,
    icon: 'information-circle-outline',
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: theme.borderWidth,
        },
        style,
      ]}
    >
      <Ionicons name={palette.icon} size={20} color={palette.fg} style={{ marginRight: SPACING.sm, marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        {title ? (
          <Text style={[type.smallBold, { color: palette.fg, marginBottom: 2 }]}>{title}</Text>
        ) : null}
        <Text style={[type.small, { color: palette.fg }]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: RADII.md,
    padding: SPACING.md,
  },
});
