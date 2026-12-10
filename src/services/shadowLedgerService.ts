import { mockShadowLedger } from '../mock/shadowLedger';

export const shadowLedgerService = {
  getFailedTransactions: async () => {
    await new Promise(resolve => setTimeout(resolve, 700));
    return mockShadowLedger;
  },
  
  resubmitTransaction: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
  },

  resubmitAll: async () => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { success: true, count: mockShadowLedger.length };
  }
};
