import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BalanceCard } from '../components/BalanceCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { PromotionCard } from '../components/PromotionCard';
import { SectionHeader } from '../components/SectionHeader';
import { StoreCard } from '../components/StoreCard';
import { colors, spacing } from '../components/theme';
import { promotions, stores, user } from '../data/mockData';
import { Store, TabKey } from '../types';

type Props = {
  pointsBalance: number;
  onSelectStore: (store: Store) => void;
  onNavigate: (tab: TabKey) => void;
};

export function HomeScreen({ pointsBalance, onSelectStore, onNavigate }: Props) {
  const firstPromotion = promotions.find((promotion) => promotion.active);

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.greetingBlock}>
        <Text style={styles.greeting}>Hola, {user.name}</Text>
        <Text style={styles.subtitle}>Build your family future when you buy nearby.</Text>
      </View>

      <BalanceCard points={pointsBalance} />
      <PrimaryButton label="Scan QR" onPress={() => onNavigate('scan')} style={styles.scanButton} />

      {firstPromotion ? (
        <View>
          <SectionHeader title="Today nearby" action="Simple boosts" />
          <PromotionCard promotion={firstPromotion} compact />
        </View>
      ) : null}

      <SectionHeader title="Nearby stores" action="Earn points" />
      <View style={styles.list}>
        {stores.map((store) => (
          <StoreCard key={store.id} store={store} onPress={() => onSelectStore(store)} />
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
  greetingBlock: {
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  greeting: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 22,
    marginTop: spacing.xs,
  },
  scanButton: {
    marginTop: spacing.md,
  },
  list: {
    gap: spacing.sm,
  },
});
