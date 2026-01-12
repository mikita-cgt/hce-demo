import {useState, useCallback} from 'react';
import {SecureStore} from '../services/SecureStore';
import {MockApi} from '../services/MockApi';

export const useWallet = () => {
  const [balance, setBalance] = useState<number>(0);

  const fetchBalance = useCallback(async () => {
    const bal = await MockApi.getBalance();
    setBalance(bal);
  }, []);

  const refreshToken = useCallback(async () => {
    const token = await MockApi.fetchPaymentToken();
    await SecureStore.saveToken(token);
    return token;
  }, []);

  return {
    balance,
    fetchBalance,
    refreshToken,
  };
};
