import { useEffect, useCallback } from 'react';
import {
  NativeModules,
  NativeEventEmitter,
  EmitterSubscription,
} from 'react-native';

const { APMBridgeModule } = NativeModules;
const bridgeEmitter = new NativeEventEmitter(APMBridgeModule);

const UNLOCK_DURATION_MS = 30000;

export interface UseAPMBridgeCallbacks {
  onTapDetected?: () => void;
  onDeactivated?: () => void;
  onServiceLocked?: () => void;
}

export const useAPMBridge = (callbacks: UseAPMBridgeCallbacks) => {
  const unlockService = useCallback(() => {
    APMBridgeModule.unlockService(UNLOCK_DURATION_MS);
  }, []);

  const setToken = useCallback((token: string) => {
    APMBridgeModule.setTokenSync(token);
  }, []);

  useEffect(() => {
    const subscriptions: EmitterSubscription[] = [];

    if (callbacks.onTapDetected) {
      const sub = bridgeEmitter.addListener(
        'onTapDetected',
        callbacks.onTapDetected,
      );
      subscriptions.push(sub);
    }

    if (callbacks.onDeactivated) {
      const sub = bridgeEmitter.addListener(
        'onDeactivated',
        callbacks.onDeactivated,
      );
      subscriptions.push(sub);
    }

    if (callbacks.onServiceLocked) {
      const sub = bridgeEmitter.addListener(
        'onServiceLocked',
        callbacks.onServiceLocked,
      );
      subscriptions.push(sub);
    }

    return () => {
      subscriptions.forEach(sub => sub.remove());
    };
  }, [
    callbacks.onTapDetected,
    callbacks.onDeactivated,
    callbacks.onServiceLocked,
  ]);

  return {
    unlockService,
    setToken,
  };
};
