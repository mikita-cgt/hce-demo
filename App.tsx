import React, { useEffect, useState, useCallback } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Info } from 'lucide-react-native';

import SlideToPay from './src/components/SlideToPay';
import { WalletCard } from './src/components/WalletCard';
import { StatusIndicator } from './src/components/StatusIndicator';
import { PaymentSummary } from './src/components/PaymentSummary';
import { useAPMBridge } from './src/hooks/useAPMBridge';
import { useWallet } from './src/hooks/useWallet';
import { COLORS } from './src/constants/colors';
import { STRINGS } from './src/constants/strings';

const App = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [status, setStatus] = useState<string>(STRINGS.statusWaitForUnlock);
  const [showSummary, setShowSummary] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<any>(null);

  const { balance, fetchBalance, refreshToken } = useWallet();
  const { unlockService, setToken } = useAPMBridge({
    onDeactivated: () => {
      if (isUnlocked) {
        setLastTransaction({
          amount: 50,
          date: new Date().toLocaleTimeString(),
          token: '**** **** **** 4242',
        });
        setShowSummary(true);
        setIsUnlocked(false);
        setStatus(STRINGS.statusTapComplete);
      }
    },
    onServiceLocked: () => {
      setIsUnlocked(false);
      setStatus(STRINGS.statusReadyToTap);
    },
  });

  const initializeApp = useCallback(async () => {
    await fetchBalance();
    const token = await refreshToken();
    setToken(token);
  }, [fetchBalance, refreshToken, setToken]);

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  const handleUnlock = async () => {
    setIsUnlocked(true);
    setStatus(STRINGS.statusReadyToTap);
    unlockService();
  };

  const closeSummary = () => {
    setShowSummary(false);
    setStatus(STRINGS.statusWaitForUnlock);
    initializeApp();
  };

  if (showSummary) {
    return (
      <SafeAreaView style={styles.container}>
        <PaymentSummary transaction={lastTransaction} onClose={closeSummary} />
      </SafeAreaView>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{STRINGS.appName}</Text>
          <TouchableOpacity style={styles.iconButton}>
            <Info size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <WalletCard balance={balance} />

        <StatusIndicator status={status} isUnlocked={isUnlocked} />

        {!isUnlocked && (
          <SlideToPay onUnlock={handleUnlock} isUnlocked={isUnlocked} />
        )}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: 'bold',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.secondaryBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
