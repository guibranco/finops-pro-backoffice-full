import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  RefreshCw, 
  AlertCircle, 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle2, 
  Clock,
  Check
} from 'lucide-react';

interface FailedRefund {
  id: string;
  policyRef: string;
  amount: number;
  reason: string;
  attemptedAt: string;
  status: 'Failed' | 'Pending' | 'Resubmitted';
  selected: boolean;
}

export const Resubmissions: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Failed' | 'Pending' | 'Resubmitted'>('Failed');
  const [data, setData] = useState<FailedRefund[]>([
    { id: 'REF-9921', policyRef: 'POL-10293', amount: 145.00, reason: 'SFTP Connection Timeout', attemptedAt: '2026-04-08 10:20', status: 'Failed', selected: false },
    { id: 'REF-9922', policyRef: 'POL-10294', amount: 80.50, reason: 'Invalid XML Schema', attemptedAt: '2026-04-08 11:15', status: 'Failed', selected: false },
    { id: 'REF-9923', policyRef: 'POL-10295', amount: 210.00, reason: 'Bank Rejection (Invalid IBAN)', attemptedAt: '2026-04-08 09:45', status: 'Failed', selected: false },
    { id: 'REF-9924', policyRef: 'POL-10296', amount: 55.00, reason: 'SFTP Connection Timeout', attemptedAt: '2026-04-08 12:30', status: 'Pending', selected: false },
  ]);

  const toggleSelect = (id: string) => {
    setData(prev => prev.map(item => item.id === id ? { ...item, selected: !item.selected } : item));
  };

  const filteredData = data.filter(item => filter === 'All' || item.status === filter);
  const selectedCount = data.filter(i => i.selected).length;

  return (
    <div className="space-y-6">
      {/* Filters & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex bg-white border border-border-main rounded-lg p-1 shadow-sm">
          {['All', 'Failed', 'Pending', 'Resubmitted'].map((f) => (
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
        <div className="flex gap-3">
          <Button variant="primary" disabled={selectedCount === 0} className="flex gap-2">
            <RefreshCw className="w-4 h-4" /> Resubmit Selected ({selectedCount})
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-main">
                <th className="py-4 px-4 w-10"></th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">ID</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Ref</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Amount</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Failure Reason</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Attempted At</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Status</th>
                <th className="py-4 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="py-4 px-4">
                    <div 
                      onClick={() => toggleSelect(item.id)}
                      className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                        item.selected ? 'bg-accent-lime border-accent-lime' : 'border-border-main bg-white'
                      }`}
                    >
                      {item.selected && <Check className="w-3 h-3 text-dark-purple" />}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm font-mono font-bold text-text-primary">{item.id}</td>
                  <td className="py-4 px-4 text-sm text-text-primary">{item.policyRef}</td>
                  <td className="py-4 px-4 text-sm font-mono font-bold text-red-600">€{item.amount.toFixed(2)}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                      <AlertCircle className="w-3 h-3 text-red-500" />
                      <span className="truncate max-w-[200px]">{item.reason}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-xs text-text-secondary">{item.attemptedAt}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase border ${
                      item.status === 'Failed' ? 'bg-red-50 text-red-600 border-red-100' :
                      item.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                      'bg-green-50 text-green-600 border-green-100'
                    }`}>
                      {item.status === 'Failed' ? <AlertCircle className="w-3 h-3" /> : 
                       item.status === 'Pending' ? <Clock className="w-3 h-3" /> : 
                       <CheckCircle2 className="w-3 h-3" />}
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-primary-purple hover:underline text-xs font-bold">Resubmit</button>
                      <button className="text-text-secondary hover:text-text-primary"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
