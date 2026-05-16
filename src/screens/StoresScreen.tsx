import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StoreCard } from '../components/StoreCard';
import { colors, spacing } from '../components/theme';
import { stores } from '../data/mockData';
import { Store } from '../types';

type Props = {
  onSelectStore: (store: Store) => void;
};

export function StoresScreen({ onSelectStore }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Stores near you</Text>
        <Text style={styles.subtitle}>Tap a local partner to see how it supports your family future.</Text>
      </View>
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
