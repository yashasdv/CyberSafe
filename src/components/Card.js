import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { RADII, SHADOW, SPACING } from '../theme/spacing';

export default function Card({
  children,
  onPress,
  style,
  variant = 'default', // 'default' | 'accent' | 'emergency' | 'muted'
  accessibilityLabel,
}) {
  const { theme } = useSettings();

  const palette = {
    default: {
      bg: theme.surface,
      border: theme.border,
    },
    accent: {
      bg: theme.accentSoft,
      border: theme.accentBorder,
    },
    emergency: {
      bg: theme.emergencySoft,
      border: theme.emergencyBorder,
    },
    muted: {
      bg: theme.surfaceAlt,
      border: theme.border,
    },
  }[variant] || { bg: theme.surface, border: theme.border };

  const cardStyle = [
    styles.card,
    {
      backgroundColor: palette.bg,
      borderColor: palette.border,
      borderWidth: theme.borderWidth,
    },
    theme.isHighContrast ? SHADOW.none : SHADOW.card,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.78}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={cardStyle}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.lg,
    padding: SPACING.lg,
  },
});
