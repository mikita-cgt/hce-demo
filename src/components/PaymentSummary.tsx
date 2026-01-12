import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CheckCircle2 } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { STRINGS } from '../constants/strings';

interface Transaction {
  amount: string;
  date: string;
  token: string;
}

interface PaymentSummaryProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  transaction,
  onClose,
}) => {
  return (
    <View style={styles.summaryContainer}>
      <CheckCircle2 size={80} color={COLORS.success} />
      <Text style={styles.summaryTitle}>{STRINGS.paymentSuccessful}</Text>
      <View style={styles.receipt}>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>{STRINGS.receiptAmount}</Text>
          <Text style={styles.receiptValue}>{STRINGS.defaultAmount}</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>{STRINGS.receiptTime}</Text>
          <Text style={styles.receiptValue}>{transaction?.date}</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>{STRINGS.receiptMethod}</Text>
          <Text style={styles.receiptValue}>{STRINGS.paymentMethod}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.doneButton} onPress={onClose}>
        <Text style={styles.doneButtonText}>{STRINGS.done}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  summaryContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  summaryTitle: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },
  receipt: {
    width: '100%',
    backgroundColor: COLORS.receiptBackground,
    borderRadius: 16,
    padding: 24,
    marginTop: 40,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  receiptLabel: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  receiptValue: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  doneButton: {
    width: '100%',
    height: 60,
    backgroundColor: COLORS.primary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
  },
  doneButtonText: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
