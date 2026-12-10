// TODO: Replace with API integration
export const mockShadowLedger = [
  {
    id: 'TX-88291',
    policyRef: 'POL-99281',
    type: 'debit',
    amount: 100.00,
    failedAt: '2026-04-08T09:15:00Z',
    reason: 'Ledger Lock Timeout',
    status: 'failed'
  },
  {
    id: 'TX-88292',
    policyRef: 'POL-10293',
    type: 'credit',
    amount: 50.00,
    failedAt: '2026-04-08T11:20:00Z',
    reason: 'Validation Error',
    status: 'failed'
  }
];
