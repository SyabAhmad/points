import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';

export type CardProps = ViewProps & {
  variant?: 'default' | 'elevated' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg';
};

export function Card({
  variant = 'default',
  padding = 'md',
  children,
  style,
  ...rest
}: CardProps) {
  const colors = useAppTheme();

  const paddingStyles = {
    none: {},
    sm: { padding: 12 },
    md: { padding: 20 },
    lg: { padding: 28 },
  };

  const variantStyles = {
    default: {
      backgroundColor: colors.backgroundCard,
      borderWidth: 1,
      borderColor: colors.border,
    },
    elevated: {
      backgroundColor: colors.backgroundCard,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 12,
      elevation: 4,
    },
    gradient: {
      backgroundColor: colors.primary,
    },
  };

  return (
    <View
      style={[styles.container, variantStyles[variant], paddingStyles[padding], style]}
      {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
  },
});
