import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  RefreshCw, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  MoreVertical, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface LedgerTransaction {
  id: string;
  policyRef: string;
  type: 'Debit' | 'Credit';
  amount: number;
  failedAt: string;
  reason: string;
  status: 'Failed' | 'Pending' | 'Resubmitted' | 'Success';
}

export const LedgerResubmissions: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Failed' | 'Pending' | 'Resubmitted' | 'Success'>('Failed');
  const [showConfirm, setShowConfirm] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<LedgerTransaction[]>([
    { id: 'TX-88291', policyRef: 'POL-10293', type: 'Debit', amount: 145.00, failedAt: '2026-04-08 14:20', reason: 'Ledger Lock Timeout', status: 'Failed' },
    { id: 'TX-88292', policyRef: 'POL-10294', type: 'Credit', amount: 80.50, failedAt: '2026-04-08 14:25', reason: 'Validation Error: Invalid Account', status: 'Failed' },
    { id: 'TX-88293', policyRef: 'POL-10295', type: 'Debit', amount: 210.00, failedAt: '2026-04-08 14:30', reason: 'Ledger Lock Timeout', status: 'Failed' },
    { id: 'TX-88294', policyRef: 'POL-10296', type: 'Debit', amount: 55.00, failedAt: '2026-04-08 14:35', reason: 'Unknown Error', status: 'Pending' },
  ]);

  const filteredData = transactions.filter(t => filter === 'All' || t.status === filter);

  const handleResubmit = (id: string) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, status: 'Resubmitted' } : t));
    setShowConfirm(null);
  };

  const handleResubmitAll = () => {
    setTransactions(prev => prev.map(t => t.status === 'Failed' ? { ...t, status: 'Resubmitted' } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex bg-white border border-border-main rounded-lg p-1 shadow-sm">
          {['All', 'Failed', 'Pending', 'Resubmitted', 'Success'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${
                filter === f 
                  ? 'bg-primary-purple text-white shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <Button variant="primary" className="flex gap-2" onClick={handleResubmitAll}>
          <RefreshCw className="w-4 h-4" /> Resubmit All Failed
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-main">
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Transaction ID</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Ref</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Type</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Amount</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Failed At</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reason</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Status</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="py-4 px-4 text-sm font-mono font-bold text-text-primary">{item.id}</td>
                  <td className="py-4 px-4 text-sm text-text-primary">{item.policyRef}</td>
                  <td className="py-4 px-4 text-sm">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      item.type === 'Debit' ? 'bg-primary-purple/10 text-primary-purple' : 'bg-accent-lime/10 text-dark-lime'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm font-mono font-bold text-text-primary">€{item.amount.toFixed(2)}</td>
                  <td className="py-4 px-4 text-xs text-text-secondary">{item.failedAt}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                      <AlertCircle className="w-3 h-3 text-red-500" />
                      <span className="truncate max-w-[150px]">{item.reason}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase border ${
                      item.status === 'Failed' ? 'bg-red-50 text-red-600 border-red-100' :
                      item.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      item.status === 'Resubmitted' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-green-50 text-green-600 border-green-100'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.status === 'Failed' && (
                        <button 
                          onClick={() => setShowConfirm(item.id)}
                          className="text-primary-purple hover:underline text-xs font-bold"
                        >
                          Resubmit
                        </button>
                      )}
                      <button className="text-text-secondary hover:text-text-primary"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark-purple/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-primary-purple/10 text-primary-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Confirm Resubmission</h3>
              <p className="text-text-secondary text-sm mt-2">
                You are about to resubmit transaction <span className="font-bold text-text-primary">{showConfirm}</span> to the Shadow Ledger. This will attempt to re-post the entry with the original metadata.
              </p>
            </div>
            <div className="p-4 bg-bg-main flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setShowConfirm(null)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={() => handleResubmit(showConfirm)}>Confirm Resubmit</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
