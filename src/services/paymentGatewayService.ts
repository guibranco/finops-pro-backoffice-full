export const paymentGatewayService = {
  getTransactionStatus: async (ref: string) => {
    await new Promise(resolve => setTimeout(resolve, 900));
    return {
      status: 'success',
      amount: 100.00,
      currency: 'EUR',
      provider: 'Stripe',
      timestamp: new Date().toISOString()
    };
  }
};
