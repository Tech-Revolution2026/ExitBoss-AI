import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  maxWidth?: number;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  style,
  maxWidth,
}) => {
  const { contentMaxWidth, isDesktop, isTablet } = useResponsive();
  const effectiveMaxWidth = maxWidth || contentMaxWidth;

  return (
    <View style={[styles.outer, (isDesktop || isTablet) && styles.outerCentered]}>
      <View style={[styles.inner, { maxWidth: effectiveMaxWidth }, style]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    width: '100%',
  },
  outerCentered: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  inner: {
    width: '100%',
    flex: 1,
  },
});
