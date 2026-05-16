import React from 'react';
import { GestureResponderEvent, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { colors, radii, spacing } from './theme';

type Props = {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: 'primary' | 'light' | 'gold';
  style?: ViewStyle;
};

export function PrimaryButton({ label, onPress, variant = 'primary', style }: Props) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.86}
      onPress={onPress}
      style={[styles.button, styles[variant], style]}
    >
      <Text style={[styles.label, variant === 'light' && styles.lightLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radii.md,
    justifyContent: 'center',
    minHeight: 56,
    paddingHorizontal: spacing.lg,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  light: {
    backgroundColor: colors.primarySoft,
  },
  gold: {
    backgroundColor: colors.gold,
  },
  label: {
    color: colors.card,
    fontSize: 17,
    fontWeight: '800',
  },
  lightLabel: {
    color: colors.primaryDark,
  },
});
