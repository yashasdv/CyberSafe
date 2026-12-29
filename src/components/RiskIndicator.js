import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING } from '../theme/spacing';

export default function RiskIndicator({ riskLevel = 'none', subtitle }) {
  const { theme, type, t } = useSettings();

  const config = {
    high: {
      bg: theme.riskHighBg,
      text: theme.riskHighText,
      border: theme.riskHighBorder,
      icon: 'warning',
      label: t('risk.high'),
    },
    suspicious: {
      bg: theme.riskMedBg,
      text: theme.riskMedText,
      border: theme.riskMedBorder,
      icon: 'alert-circle',
      label: t('risk.suspicious'),
    },
    none: {
      bg: theme.riskLowBg,
      text: theme.riskLowText,
      border: theme.riskLowBorder,
      icon: 'information-circle',
      label: t('risk.none'),
    },
  }[riskLevel] || {
    bg: theme.riskLowBg,
    text: theme.riskLowText,
    border: theme.riskLowBorder,
    icon: 'information-circle',
    label: t('risk.none'),
  };

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.container,
        {
          backgroundColor: config.bg,
          borderColor: config.border,
          borderWidth: theme.isHighContrast ? 2 : 1.5,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <Ionicons name={config.icon} size={26} color={config.text} style={{ marginRight: SPACING.md }} />
        <Text style={[type.h2, { color: config.text, flex: 1 }]}>{config.label}</Text>
      </View>
      {subtitle ? (
        <Text style={[type.small, { color: config.text, marginTop: SPACING.sm }]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: RADII.lg,
    padding: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
