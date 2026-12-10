import React, { useEffect, useRef } from 'react';
import { Animated, TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';

interface GlowButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'gold' | 'purple' | 'outline' | 'danger';
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  size = 'md',
  fullWidth = false,
  disabled = false,
  style,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (variant === 'gold' || variant === 'primary') {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1400,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0.95,
            duration: 1400,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
  }, [variant]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  let gradientColors: readonly [string, string, ...string[]] = THEME.colors.gradientPrimary;
  let textColor = '#070B19';
  let borderColor = 'transparent';

  if (variant === 'gold') {
    gradientColors = THEME.colors.gradientGold;
    textColor = '#281A00';
  } else if (variant === 'purple') {
    gradientColors = THEME.colors.gradientPurple;
    textColor = '#FFFFFF';
  } else if (variant === 'outline') {
    textColor = THEME.colors.primary;
    borderColor = THEME.colors.borderGlow;
  } else if (variant === 'danger') {
    gradientColors = ['#EF4444', '#DC2626'];
    textColor = '#FFFFFF';
  }

  const height = size === 'sm' ? 36 : size === 'lg' ? 54 : 46;
  const fontSize = size === 'sm' ? 12 : size === 'lg' ? 16 : 14;

  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleAnim }] },
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          styles.touchable,
          { height },
          variant === 'outline' && {
            borderWidth: 1.5,
            borderColor,
            backgroundColor: THEME.colors.backgroundElevated,
          },
          disabled && { opacity: 0.5 },
        ]}
      >
        {variant !== 'outline' ? (
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.gradient, { height }]}
          >
            {icon && <Animated.View style={styles.iconContainer}>{icon}</Animated.View>}
            <Text style={[styles.text, { color: textColor, fontSize }]}>{title}</Text>
          </LinearGradient>
        ) : (
          <Animated.View style={[styles.contentRow, { height }]}>
            {icon && <Animated.View style={styles.iconContainer}>{icon}</Animated.View>}
            <Text style={[styles.text, { color: textColor, fontSize }]}>{title}</Text>
          </Animated.View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: THEME.radius.md,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    width: '100%',
    paddingHorizontal: THEME.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentRow: {
    width: '100%',
    paddingHorizontal: THEME.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: THEME.spacing.sm,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
