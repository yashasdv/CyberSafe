import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function Button({
  label,
  onPress,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'emergency' | 'ghost'
  icon,
  disabled = false,
  loading = false,
  style,
  accessibilityLabel,
}) {
  const { theme, type } = useSettings();

  const variantStyle = {
    primary: {
      bg: theme.primary,
      text: theme.primaryText,
      border: theme.primary,
    },
    secondary: {
      bg: theme.accentSoft,
      text: theme.primary,
      border: theme.accentBorder,
    },
    outline: {
      bg: theme.surface,
      text: theme.primary,
      border: theme.primary,
    },
    emergency: {
      bg: theme.emergency,
      text: theme.emergencyText,
      border: theme.emergency,
    },
    ghost: {
      bg: 'transparent',
      text: theme.accent,
      border: 'transparent',
    },
  }[variant] || { bg: theme.primary, text: theme.primaryText, border: theme.primary };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled: disabled || loading }}
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.bg,
          borderColor: variantStyle.border,
          borderWidth: variant === 'ghost' ? 0 : theme.borderWidth,
          opacity: disabled ? 0.55 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.text} size="small" />
      ) : (
        <View style={styles.inner}>
          {icon ? (
            <Ionicons
              name={icon}
              size={20}
              color={variantStyle.text}
              style={{ marginRight: SPACING.sm }}
            />
          ) : null}
          <Text
            style={[type.bodyBold, { color: variantStyle.text, textAlign: 'center', flexShrink: 1 }]}
          >
            {label}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: TOUCH_TARGET,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
