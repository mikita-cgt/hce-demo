import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Wallet, CreditCard} from 'lucide-react-native';
import {COLORS} from '../constants/colors';
import {STRINGS} from '../constants/strings';

interface WalletCardProps {
  balance: number;
}

export const WalletCard: React.FC<WalletCardProps> = ({balance}) => {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Wallet size={32} color={COLORS.textPrimary} />
          <Text style={styles.cardType}>{STRINGS.cardType}</Text>
        </View>
        <Text style={styles.balanceLabel}>{STRINGS.balanceLabel}</Text>
        <Text style={styles.balanceValue}>${balance.toFixed(2)}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardNumber}>{STRINGS.cardNumber}</Text>
          <CreditCard size={24} color={COLORS.textPrimary} opacity={0.5} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  card: {
    height: 200,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 24,
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardType: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  balanceLabel: {
    color: COLORS.textSemiMuted,
    fontSize: 16,
    marginTop: 10,
  },
  balanceValue: {
    color: COLORS.textPrimary,
    fontSize: 36,
    fontWeight: 'bold',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardNumber: {
    color: COLORS.textPrimary,
    fontSize: 18,
    letterSpacing: 2,
  },
});
