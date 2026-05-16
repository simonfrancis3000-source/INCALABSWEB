import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TabKey } from '../types';
import { colors, radii, spacing } from './theme';

const tabs: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: 'home', label: 'Home', icon: '⌂' },
  { key: 'scan', label: 'Scan', icon: '□' },
  { key: 'stores', label: 'Stores', icon: '◌' },
  { key: 'promotions', label: 'Promos', icon: '✦' },
  { key: 'profile', label: 'Profile', icon: '☺' },
];

type Props = {
  activeTab: TabKey;
  onTabPress: (tab: TabKey) => void;
};

export function BottomNav({ activeTab, onTabPress }: Props) {
  return (
    <View style={styles.nav}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <TouchableOpacity
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            activeOpacity={0.82}
            key={tab.key}
            onPress={() => onTabPress(tab.key)}
            style={[styles.item, active && styles.activeItem]}
          >
            <Text style={[styles.icon, active && styles.activeText]}>{tab.icon}</Text>
            <Text style={[styles.label, active && styles.activeText]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    padding: spacing.xs,
  },
  item: {
    alignItems: 'center',
    borderRadius: radii.md,
    flex: 1,
    paddingVertical: spacing.sm,
  },
  activeItem: {
    backgroundColor: colors.primarySoft,
  },
  icon: {
    color: colors.muted,
    fontSize: 18,
    fontWeight: '900',
  },
  label: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },
  activeText: {
    color: colors.primaryDark,
  },
});
