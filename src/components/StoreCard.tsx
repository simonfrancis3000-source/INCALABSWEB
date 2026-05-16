import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Store } from '../types';
import { colors, radii, spacing } from './theme';

type Props = {
  store: Store;
  onPress?: () => void;
};

export function StoreCard({ store, onPress }: Props) {
  return (
    <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={styles.card}>
      <View style={styles.storeIcon}>
        <Text style={styles.storeIconText}>H</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{store.name}</Text>
        <Text style={styles.meta}>{store.distance} • {store.location}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Earn points here</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  storeIcon: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 18,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  storeIconText: {
    color: colors.primaryDark,
    fontSize: 22,
    fontWeight: '900',
  },
  content: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  meta: {
    color: colors.muted,
    fontSize: 14,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.goldSoft,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    color: '#6A4900',
    fontSize: 12,
    fontWeight: '800',
  },
});
