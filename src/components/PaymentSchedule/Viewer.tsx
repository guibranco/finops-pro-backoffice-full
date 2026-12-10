import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Search, Database, FileText, Server } from 'lucide-react';

interface ScheduleItem {
  id: number;
  dueDate: string;
  amount: number;
  status: string;
}

export const Viewer: React.FC = () => {
  const [activeSource, setActiveSource] = useState<'admin' | 'rerates' | 'ps'>('admin');
  const [policyRef, setPolicyRef] = useState('');
  const [data, setData] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLoad = () => {
    if (!policyRef) return;
    setLoading(true);
    // Mock data population
    setTimeout(() => {
      const mockData: ScheduleItem[] = [
        { id: 1, dueDate: '2026-01-15', amount: 145.00, status: 'Collected' },
        { id: 2, dueDate: '2026-02-15', amount: 145.00, status: 'Pending' },
        { id: 3, dueDate: '2026-03-15', amount: 145.00, status: 'Pending' },
        { id: 4, dueDate: '2026-04-15', amount: 145.00, status: 'Pending' },
      ];
      setData(mockData);
      setLoading(false);
    }, 800);
  };

  const sources = [
    { id: 'admin', label: 'Policy Admin', icon: Database, color: 'bg-primary-purple' },
    { id: 'rerates', label: 'Rerates Service', icon: Server, color: 'bg-accent-lime' },
    { id: 'ps', label: 'Payment Schedule Service', icon: FileText, color: 'bg-dark-purple' },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Reference</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Search by Policy Reference..." 
                className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={policyRef}
                onChange={(e) => setPolicyRef(e.target.value)}
              />
            </div>
          </div>
          <Button variant="primary" onClick={handleLoad} disabled={loading}>
            {loading ? 'Loading...' : 'Load Data'}
          </Button>
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        {sources.map((source) => (
          <button
            key={source.id}
            onClick={() => setActiveSource(source.id as any)}
            className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all ${
              activeSource === source.id 
                ? 'bg-white border-accent-lime shadow-md scale-105' 
                : 'bg-white border-border-main opacity-60 hover:opacity-100'
            }`}
          >
            <div className={`p-2 rounded-lg text-white ${source.color}`}>
              <source.icon className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className={`text-xs font-bold uppercase tracking-tight ${activeSource === source.id ? 'text-dark-purple' : 'text-text-secondary'}`}>
                {source.label}
              </p>
              <span className={`text-[10px] font-bold ${activeSource === source.id ? 'text-accent-lime' : 'text-text-secondary'}`}>
                Source Active
              </span>
            </div>
          </button>
        ))}
      </div>

      <Card title={`${sources.find(s => s.id === activeSource)?.label} Data`} subtitle={`Viewing schedule items for ${policyRef || 'N/A'}`}>
        <div className="overflow-x-auto border border-border-main rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead className="bg-bg-main">
              <tr>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Instalment #</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Due Date</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Amount</th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {data.length > 0 ? (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-bg-main/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-text-primary">{item.id}</td>
                    <td className="px-4 py-3 text-sm text-text-primary">{item.dueDate}</td>
                    <td className="px-4 py-3 text-sm font-mono font-bold text-text-primary">€{item.amount.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                        item.status === 'Collected' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-accent-lime/10 text-dark-lime border-accent-lime/20'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-sm text-text-secondary italic">
                    {policyRef ? 'Click "Load Data" to fetch results' : 'Enter a policy reference to begin'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
