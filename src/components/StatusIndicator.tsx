import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import PulseAnimation from './PulseAnimation';
import {COLORS} from '../constants/colors';
import {STRINGS} from '../constants/strings';

interface StatusIndicatorProps {
  status: string;
  isUnlocked: boolean;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  isUnlocked,
}) => {
  return (
    <View style={styles.container}>
      <PulseAnimation active={isUnlocked} />
      <Text style={[styles.statusText, isUnlocked && styles.statusActive]}>
        {status}
      </Text>
      {isUnlocked && (
        <Text style={styles.timerHint}>{STRINGS.timerHint}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusText: {
    color: COLORS.textSecondary,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
  },
  statusActive: {
    color: COLORS.success,
  },
  timerHint: {
    color: COLORS.textTertiary,
    fontSize: 12,
    marginTop: 4,
  },
});
