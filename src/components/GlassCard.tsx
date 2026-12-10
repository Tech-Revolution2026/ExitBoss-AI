import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, ViewStyle, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'normal' | 'glowCyan' | 'glowGold' | 'purpleAccent';
  animated?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  variant = 'normal',
  animated = false,
}) => {
  const pulseAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    if (variant === 'glowCyan' || variant === 'glowGold' || animated) {
      const pulseLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.03,
            duration: 2200,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0.85,
            duration: 2200,
            useNativeDriver: true,
          }),
        ])
      );
      pulseLoop.start();
      return () => pulseLoop.stop();
    }
  }, [variant, animated]);

  let borderColor = THEME.colors.border;
  if (variant === 'glowCyan') borderColor = THEME.colors.borderGlow;
  if (variant === 'glowGold') borderColor = THEME.colors.borderGold;
  if (variant === 'purpleAccent') borderColor = 'rgba(217, 70, 239, 0.4)';

  const CardWrapper = animated ? Animated.View : View;

  return (
    <CardWrapper
      style={[
        styles.cardContainer,
        { borderColor },
        variant === 'glowCyan' && THEME.shadows.glowCyan,
        variant === 'glowGold' && THEME.shadows.glowGold,
        animated && { transform: [{ scale: pulseAnim }] },
        style,
      ]}
    >
      <LinearGradient
        colors={THEME.colors.gradientCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {children}
      </LinearGradient>
    </CardWrapper>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: THEME.radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    backgroundColor: THEME.colors.backgroundCard,
    ...THEME.shadows.subtle,
  },
  gradient: {
    padding: THEME.spacing.lg,
  },
});



