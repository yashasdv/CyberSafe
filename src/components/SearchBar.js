import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function SearchBar({ value, onChangeText, placeholder, onSubmitEditing }) {
  const { theme, type, t } = useSettings();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          borderWidth: theme.borderWidth,
        },
      ]}
    >
      <Ionicons name="search" size={20} color={theme.textMuted} style={{ marginRight: SPACING.sm }} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        returnKeyType="search"
        onSubmitEditing={onSubmitEditing}
        accessibilityLabel={placeholder}
        style={[type.body, styles.input, { color: theme.text }]}
      />
      {value && value.length > 0 ? (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel={t('common.clear')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.clearBtn}
        >
          <Ionicons name="close-circle" size={20} color={theme.textMuted} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    minHeight: TOUCH_TARGET,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.sm,
  },
  clearBtn: {
    minWidth: 36,
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
