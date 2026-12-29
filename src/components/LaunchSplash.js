import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';
import { RADII, SPACING, TOUCH_TARGET } from '../theme/spacing';

export default function LaunchSplash({ onFinish }) {
  const { theme, type, t } = useSettings();
  const useNative = Platform.OS !== 'web';

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.82)).current;
  const textSlide = useRef(new Animated.Value(16)).current;
  const ringScale = useRef(new Animated.Value(0.9)).current;
  const ringOpacity = useRef(new Animated.Value(0.55)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: useNative,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 55,
        useNativeDriver: useNative,
      }),
      Animated.timing(textSlide, {
        toValue: 0,
        duration: 600,
        delay: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: useNative,
      }),
    ]).start();

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(ringScale, {
            toValue: 1.25,
            duration: 1100,
            easing: Easing.out(Easing.ease),
            useNativeDriver: useNative,
          }),
          Animated.timing(ringOpacity, {
            toValue: 0,
            duration: 1100,
            easing: Easing.out(Easing.ease),
            useNativeDriver: useNative,
          }),
        ]),
        Animated.parallel([
          Animated.timing(ringScale, { toValue: 0.9, duration: 0, useNativeDriver: useNative }),
          Animated.timing(ringOpacity, { toValue: 0.5, duration: 0, useNativeDriver: useNative }),
        ]),
      ])
    );
    pulseLoop.start();

    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 280,
        useNativeDriver: useNative,
      }).start(() => onFinish && onFinish());
    }, 2300);

    return () => {
      clearTimeout(timer);
      pulseLoop.stop();
    };
  }, [fadeAnim, onFinish, ringOpacity, ringScale, scaleAnim, textSlide, useNative]);

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: theme.primary, opacity: fadeAnim },
      ]}
    >
      <View style={styles.center}>
        <View style={styles.badgeContainer}>
          <Animated.View
            style={[
              styles.pulseRing,
              {
                borderColor: 'rgba(191, 219, 254, 0.7)',
                opacity: ringOpacity,
                transform: [{ scale: ringScale }],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.shieldCircle,
              {
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                borderColor: 'rgba(191, 219, 254, 0.45)',
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <Ionicons name="shield-checkmark" size={56} color="#FFFFFF" />
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.textBlock,
            { transform: [{ translateY: textSlide }] },
          ]}
        >
          <Text style={[type.display, styles.appName]}>{t('app.name')}</Text>
          <Text style={[type.body, styles.tagline]}>{t('app.tagline')}</Text>
        </Animated.View>
      </View>

      <TouchableOpacity
        onPress={onFinish}
        accessibilityRole="button"
        accessibilityLabel={t('app.name')}
        style={styles.skipBtn}
      >
        <Text style={[type.smallBold, { color: '#BFDBFE' }]}>
          {t('common.open')} →
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeContainer: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 2,
  },
  shieldCircle: {
    width: 108,
    height: 108,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  tagline: {
    color: 'rgba(255, 255, 255, 0.88)',
    textAlign: 'center',
    marginTop: SPACING.xs,
    maxWidth: 320,
  },
  skipBtn: {
    minHeight: TOUCH_TARGET,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: 'rgba(191, 219, 254, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
