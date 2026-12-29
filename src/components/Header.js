import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '../context/SettingsContext';
import { SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function Header({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
  isHome = false,
}) {
  const { theme, type, t } = useSettings();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.primary,
          paddingTop: insets.top + SPACING.md,
          borderBottomWidth: theme.isHighContrast ? 2 : 0,
          borderBottomColor: theme.border,
        },
      ]}
    >
      <View style={styles.row}>
        {showBack ? (
          <TouchableOpacity
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel={t('common.back')}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
            style={[styles.iconButton, { marginRight: SPACING.sm }]}
          >
            <Ionicons name="arrow-back" size={24} color={theme.primaryText} />
          </TouchableOpacity>
        ) : isHome ? (
          <View
            style={[
              styles.logoBadge,
              {
                backgroundColor: 'rgba(255,255,255,0.16)',
                marginRight: SPACING.md,
              },
            ]}
          >
            <Ionicons name="shield-checkmark" size={26} color={theme.primaryText} />
          </View>
        ) : null}

        <View style={styles.titleWrap}>
          <Text
            style={[
              isHome ? type.display : type.h1,
              { color: theme.primaryText },
            ]}
            numberOfLines={2}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[
                type.small,
                { color: 'rgba(255,255,255,0.88)', marginTop: 2 },
              ]}
              numberOfLines={2}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        {rightAction ? <View style={styles.rightWrap}>{rightAction}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
  },
  rightWrap: {
    marginLeft: SPACING.sm,
  },
});
