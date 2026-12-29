import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  minHeight = 120,
  error,
  autoCapitalize = 'sentences',
  autoCorrect = true,
  keyboardType = 'default',
  accessibilityLabel,
}) {
  const { theme, type, t } = useSettings();

  return (
    <View style={styles.wrap}>
      {label ? (
        <Text style={[type.smallBold, { color: theme.text, marginBottom: SPACING.xs }]}>
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: theme.surface,
            borderColor: error ? theme.emergency : theme.borderStrong,
            borderWidth: theme.isHighContrast ? 1.5 : 1,
          },
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.textMuted}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          keyboardType={keyboardType}
          accessibilityLabel={accessibilityLabel || label || placeholder}
          style={[
            type.body,
            styles.input,
            {
              color: theme.text,
              minHeight: multiline ? minHeight : TOUCH_TARGET,
            },
          ]}
        />
        {value && value.length > 0 ? (
          <TouchableOpacity
            onPress={() => onChangeText('')}
            accessibilityRole="button"
            accessibilityLabel={t('common.clear')}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={styles.clearBtn}
          >
            <Ionicons name="close-circle" size={22} color={theme.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>
      {error ? (
        <Text style={[type.small, { color: theme.emergency, marginTop: SPACING.xs }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
  },
  inputBox: {
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: SPACING.md,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.md,
  },
  clearBtn: {
    minWidth: 36,
    minHeight: TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.xs,
  },
});
