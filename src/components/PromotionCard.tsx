import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Promotion } from '../types';
import { PrimaryButton } from './PrimaryButton';
import { colors, radii, spacing } from './theme';

type Props = {
  promotion: Promotion;
  compact?: boolean;
};

export function PromotionCard({ promotion, compact = false }: Props) {
  return (
    <View style={[styles.card, compact && styles.compactCard]}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>Bonus points</Text>
        <Text style={styles.date}>Valid until {promotion.validUntil}</Text>
      </View>
      <Text style={styles.title}>{promotion.title}</Text>
      <Text style={styles.description}>{promotion.description}</Text>
      {!compact && <PrimaryButton label="Activate" onPress={() => undefined} variant="light" style={styles.button} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    padding: spacing.md,
  },
  compactCard: {
    backgroundColor: colors.goldSoft,
    borderColor: '#FFE4A1',
  },
  labelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  date: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginTop: spacing.sm,
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  button: {
    marginTop: spacing.md,
    minHeight: 48,
  },
});
