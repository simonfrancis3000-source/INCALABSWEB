import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, radii, spacing } from '../components/theme';
import { user } from '../data/mockData';

type Props = {
  pointsBalance: number;
};

const qrCells = [
  true, true, true, false, true, false, true,
  true, false, true, false, false, true, false,
  true, true, true, true, false, true, true,
  false, false, true, false, true, false, false,
  true, false, false, true, true, true, false,
  false, true, true, false, false, true, true,
  true, false, true, true, false, false, true,
];

export function ProfileScreen({ pointsBalance }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.points}>{pointsBalance.toLocaleString()} total points</Text>
        <Text style={styles.caption}>Your identity QR helps stores add points quickly.</Text>

        <View style={styles.qrBox}>
          {qrCells.map((filled, index) => (
            <View key={`${filled}-${index}`} style={[styles.qrCell, filled && styles.qrCellFilled]} />
          ))}
        </View>
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Basic settings</Text>
        <Text style={styles.settingRow}>Notifications: On</Text>
        <Text style={styles.settingRow}>Language: English</Text>
        <Text style={styles.settingRow}>Trusted local stores only</Text>
        <PrimaryButton label="Update settings" onPress={() => undefined} variant="light" style={styles.settingsButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    padding: spacing.md,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 999,
    height: 88,
    justifyContent: 'center',
    width: 88,
  },
  avatarText: {
    color: colors.card,
    fontSize: 38,
    fontWeight: '900',
  },
  name: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    marginTop: spacing.md,
  },
  points: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: '900',
    marginTop: spacing.xs,
  },
  caption: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  qrBox: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: spacing.lg,
    padding: spacing.md,
    width: 166,
  },
  qrCell: {
    backgroundColor: '#EEF4F7',
    height: 14,
    width: 14,
  },
  qrCellFilled: {
    backgroundColor: colors.text,
  },
  settingsCard: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    marginTop: spacing.md,
    padding: spacing.lg,
  },
  settingsTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  settingRow: {
    color: colors.muted,
    fontSize: 16,
    paddingVertical: spacing.sm,
  },
  settingsButton: {
    marginTop: spacing.md,
  },
});
