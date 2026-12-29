import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function BottomTabBar({ tabs, activeTab, onSelectTab }) {
  const { theme, type } = useSettings();
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        {
          backgroundColor: theme.surface,
          borderTopColor: theme.isHighContrast ? theme.border : theme.border,
          borderTopWidth: theme.isHighContrast ? 2 : 1,
          paddingBottom: Math.max(insets.bottom, SPACING.sm),
        },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        const color = isActive ? theme.primary : theme.textSecondary;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onSelectTab(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={tab.label}
            activeOpacity={0.75}
            style={styles.tabItem}
          >
            <View
              style={[
                styles.iconPill,
                isActive && {
                  backgroundColor: theme.accentSoft,
                  borderColor: theme.isHighContrast ? theme.primary : theme.accentBorder,
                  borderWidth: theme.isHighContrast ? 1.5 : 1,
                },
              ]}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={22}
                color={color}
              />
            </View>
            <Text
              style={[
                isActive ? type.caption : type.caption,
                {
                  color,
                  fontWeight: isActive ? '700' : '500',
                  marginTop: 2,
                  textAlign: 'center',
                },
              ]}
              numberOfLines={2}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: SPACING.xs,
    paddingHorizontal: SPACING.xs,
    elevation: 8,
    shadowColor: '#0F2C59',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  tabItem: {
    flex: 1,
    minHeight: TOUCH_TARGET + 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  iconPill: {
    minWidth: 52,
    height: 32,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
