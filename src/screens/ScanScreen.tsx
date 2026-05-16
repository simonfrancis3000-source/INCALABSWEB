import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, radii, spacing } from '../components/theme';
import { stores } from '../data/mockData';

type Props = {
  pointsBalance: number;
  onEarnPoints: (points: number) => void;
};

export function ScanScreen({ pointsBalance, onEarnPoints }: Props) {
  const [scanned, setScanned] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scannedStore = stores[0];

  useEffect(() => {
    if (scanned) {
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 260, useNativeDriver: true }),
      ]).start();
    }
  }, [opacity, scale, scanned]);

  const completeScan = () => {
    const points = 64;
    setEarnedPoints(points);
    setScanned(true);
    onEarnPoints(points);
  };

  return (
    <View style={styles.container}>
      {!scanned ? (
        <View style={styles.scanContent}>
          <Text style={styles.title}>Scan store QR to earn points</Text>
          <View style={styles.cameraPanel}>
            <View style={styles.scanFrame}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              <Text style={styles.frameText}>Place QR here</Text>
            </View>
          </View>
          <PrimaryButton label="Simulate scan" onPress={completeScan} />
          <PrimaryButton label="Enter code manually" onPress={completeScan} variant="light" style={styles.manualButton} />
        </View>
      ) : (
        <Animated.View style={[styles.successCard, { opacity, transform: [{ scale }] }]}>
          <View style={styles.checkCircle}>
            <Text style={styles.check}>✓</Text>
          </View>
          <Text style={styles.successTitle}>Points added</Text>
          <Text style={styles.successCopy}>{scannedStore.name} helped grow your family future.</Text>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Points earned</Text>
            <Text style={styles.resultValue}>+{earnedPoints}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Updated balance</Text>
            <Text style={styles.resultValue}>{pointsBalance.toLocaleString()}</Text>
          </View>
          <PrimaryButton label="Scan another QR" onPress={() => setScanned(false)} style={styles.doneButton} />
        </Animated.View>
      )}
    </View>
  );
}

const cornerBase = {
  borderColor: colors.gold,
  height: 46,
  position: 'absolute' as const,
  width: 46,
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
    padding: spacing.md,
  },
  scanContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '900',
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  cameraPanel: {
    alignItems: 'center',
    backgroundColor: '#10251F',
    borderRadius: radii.lg,
    height: 360,
    justifyContent: 'center',
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  scanFrame: {
    alignItems: 'center',
    borderColor: 'rgba(255,255,255,0.22)',
    borderRadius: radii.lg,
    borderWidth: 1,
    height: 230,
    justifyContent: 'center',
    width: 230,
  },
  corner: cornerBase,
  topLeft: { borderLeftWidth: 5, borderTopWidth: 5, left: 0, top: 0 },
  topRight: { borderRightWidth: 5, borderTopWidth: 5, right: 0, top: 0 },
  bottomLeft: { borderBottomWidth: 5, borderLeftWidth: 5, bottom: 0, left: 0 },
  bottomRight: { borderBottomWidth: 5, borderRightWidth: 5, bottom: 0, right: 0 },
  frameText: {
    color: '#DDF3EC',
    fontSize: 16,
    fontWeight: '800',
  },
  manualButton: {
    marginTop: spacing.sm,
  },
  successCard: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    marginTop: spacing.xl,
    padding: spacing.lg,
  },
  checkCircle: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 999,
    height: 92,
    justifyContent: 'center',
    width: 92,
  },
  check: {
    color: colors.primary,
    fontSize: 50,
    fontWeight: '900',
  },
  successTitle: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
    marginTop: spacing.md,
    textAlign: 'center',
  },
  successCopy: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
    marginBottom: spacing.lg,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  resultRow: {
    alignItems: 'center',
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  resultLabel: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: '700',
  },
  resultValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  doneButton: {
    marginTop: spacing.md,
  },
});
