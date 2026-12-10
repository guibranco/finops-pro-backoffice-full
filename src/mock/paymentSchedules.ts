// TODO: Replace with API integration
export const mockPaymentSchedules = [
  {
    id: 'SCH-001',
    policyRef: 'POL-99281',
    riskRef: 'RISK-882',
    term: '12 Months',
    premium: 1200.00,
    items: [
      { id: 'ITEM-1', dueDate: '2026-05-01', amount: 100.00, status: 'pending' },
      { id: 'ITEM-2', dueDate: '2026-06-01', amount: 100.00, status: 'pending' },
    ]
  }
];
