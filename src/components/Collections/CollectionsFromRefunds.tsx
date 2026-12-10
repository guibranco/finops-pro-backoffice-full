import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Layers, ArrowRight, CheckCircle2, Info } from 'lucide-react';

export const CollectionsFromRefunds: React.FC = () => {
  const [selectedRefund, setSelectedRefund] = useState('');
  const [isPopulated, setIsPopulated] = useState(false);

  const mockRefunds = [
    { id: 'REF-9921', policy: 'POL-10293', amount: 145.00, method: 'SEPA DD' },
    { id: 'REF-9922', policy: 'POL-10294', amount: 80.50, method: 'Card' },
    { id: 'REF-9923', policy: 'POL-10295', amount: 210.00, method: 'SEPA DD' },
  ];

  const handlePopulate = (id: string) => {
    setSelectedRefund(id);
    setIsPopulated(true);
  };

  const activeRefund = mockRefunds.find(r => r.id === selectedRefund);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card title="Collections from PS Refunds" subtitle="Generate a collection item directly from a previously created refund record">
        <div className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Select PS Refund Record</label>
            <select 
              className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-accent-lime"
              value={selectedRefund}
              onChange={(e) => handlePopulate(e.target.value)}
            >
              <option value="">-- Choose a Refund --</option>
              {mockRefunds.map(r => (
                <option key={r.id} value={r.id}>{r.id} - {r.policy} (€{r.amount.toFixed(2)})</option>
              ))}
            </select>
          </div>

          {isPopulated && activeRefund && (
            <div className="animate-in fade-in slide-in-from-top-4 duration-300 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-accent-lime/5 border border-accent-lime/20 rounded-2xl">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Reference</label>
                  <p className="text-lg font-bold text-text-primary">{activeRefund.policy}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Collection Amount</label>
                  <p className="text-lg font-bold text-red-600">-€{activeRefund.amount.toFixed(2)}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Payment Method</label>
                  <p className="text-lg font-bold text-text-primary">{activeRefund.method}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Collection Type</label>
                  <p className="text-lg font-bold text-text-primary">Refund Recovery</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl text-blue-700">
                <Info className="w-5 h-5 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold uppercase tracking-tight">Auto-Population Active</p>
                  <p className="mt-1">All fields have been mapped from the source refund record <strong>{activeRefund.id}</strong>. Review the details above before submitting to the collections service.</p>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-border-main">
                <Button variant="ghost" onClick={() => setIsPopulated(false)}>Clear</Button>
                <Button variant="primary" className="flex-1 flex gap-2">
                  <Layers className="w-4 h-4" /> Create Collection Item
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
