import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PromotionCard } from '../components/PromotionCard';
import { colors, spacing } from '../components/theme';
import { promotions } from '../data/mockData';

export function PromotionsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Simple boosts</Text>
        <Text style={styles.subtitle}>Distributor offers that add more future points from everyday local shopping.</Text>
      </View>
      <View style={styles.list}>
        {promotions.filter((promotion) => promotion.active).map((promotion) => (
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
  header: {
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  title: {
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
  list: {
    gap: spacing.sm,
  },
});
