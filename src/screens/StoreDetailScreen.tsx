import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { PromotionCard } from '../components/PromotionCard';
import { SectionHeader } from '../components/SectionHeader';
import { colors, radii, spacing } from '../components/theme';
import { promotions } from '../data/mockData';
import { Store, TabKey } from '../types';

type Props = {
  store: Store;
  onNavigate: (tab: TabKey) => void;
};

export function StoreDetailScreen({ store, onNavigate }: Props) {
  const activePromotions = promotions.filter((promotion) => promotion.active && (!promotion.storeId || promotion.storeId === store.id));

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>H</Text>
        </View>
        <Text style={styles.name}>{store.name}</Text>
        <Text style={styles.address}>{store.address ?? store.location}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Earn points here</Text>
        </View>
        <PrimaryButton label="Show QR" onPress={() => onNavigate('scan')} style={styles.button} />
      </View>

      <SectionHeader title="Active promotions" />
      <View style={styles.list}>
        {activePromotions.map((promotion) => (
          <PromotionCard key={promotion.id} promotion={promotion} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.background,
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  icon: {
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 28,
    height: 82,
    justifyContent: 'center',
    width: 82,
  },
  iconText: {
    color: colors.primaryDark,
    fontSize: 34,
    fontWeight: '900',
  },
  name: {
    color: colors.text,
    fontSize: 27,
    fontWeight: '900',
    marginTop: spacing.md,
    textAlign: 'center',
  },
  address: {
    color: colors.muted,
    fontSize: 16,
    marginTop: spacing.xs,
  },
  badge: {
    backgroundColor: colors.goldSoft,
    borderRadius: 999,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  badgeText: {
    color: '#6A4900',
    fontWeight: '900',
  },
  button: {
    alignSelf: 'stretch',
    marginTop: spacing.lg,
  },
  list: {
    gap: spacing.sm,
  },
});
