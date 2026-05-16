import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing } from './theme';

type Props = {
  points: number;
};

export function BalanceCard({ points }: Props) {
  const progress = Math.min(points / 2000, 1);

  return (
    <View style={styles.card}>
      <Text style={styles.eyebrow}>Family future balance</Text>
      <View style={styles.row}>
        <Text style={styles.points}>{points.toLocaleString()}</Text>
        <View style={styles.coin}>
          <Text style={styles.coinText}>pts</Text>
        </View>
      </View>
      <Text style={styles.message}>Every local purchase helps build something for tomorrow.</Text>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.progressText}>{Math.round(progress * 100)}% toward the next family milestone</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryDark,
    borderRadius: radii.lg,
    padding: spacing.lg,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 22,
  },
  eyebrow: {
    color: '#BFE9DD',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  points: {
    color: colors.card,
    fontSize: 44,
    fontWeight: '900',
  },
  coin: {
    backgroundColor: colors.gold,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  coinText: {
    color: '#593E00',
    fontWeight: '900',
  },
  message: {
    color: '#ECFFF9',
    fontSize: 16,
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  progressTrack: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 999,
    height: 10,
    marginTop: spacing.lg,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: colors.gold,
    borderRadius: 999,
    height: '100%',
  },
  progressText: {
    color: '#DDF3EC',
    fontSize: 13,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
});
