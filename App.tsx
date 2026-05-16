import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { BottomNav } from './src/components/BottomNav';
import { colors } from './src/components/theme';
import { user } from './src/data/mockData';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { PromotionsScreen } from './src/screens/PromotionsScreen';
import { ScanScreen } from './src/screens/ScanScreen';
import { StoreDetailScreen } from './src/screens/StoreDetailScreen';
import { StoresScreen } from './src/screens/StoresScreen';
import { Store, TabKey } from './src/types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [pointsBalance, setPointsBalance] = useState(user.pointsBalance);

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
    setActiveTab('stores');
  };

  const handleTabPress = (tab: TabKey) => {
    if (tab !== 'stores') {
      setSelectedStore(null);
    }
    setActiveTab(tab);
  };

  const renderScreen = () => {
    if (activeTab === 'home') {
      return <HomeScreen pointsBalance={pointsBalance} onSelectStore={handleSelectStore} onNavigate={handleTabPress} />;
    }

    if (activeTab === 'scan') {
      return <ScanScreen pointsBalance={pointsBalance} onEarnPoints={(points) => setPointsBalance((current) => current + points)} />;
    }

    if (activeTab === 'stores') {
      return selectedStore ? (
        <StoreDetailScreen store={selectedStore} onNavigate={handleTabPress} />
      ) : (
        <StoresScreen onSelectStore={handleSelectStore} />
      );
    }

    if (activeTab === 'promotions') {
      return <PromotionsScreen />;
    }

    return <ProfileScreen pointsBalance={pointsBalance} />;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.appShell}>{renderScreen()}</View>
      <BottomNav activeTab={activeTab} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  appShell: {
    flex: 1,
  },
});
