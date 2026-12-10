import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Download, 
  Database, 
  Layers, 
  Book, 
  CreditCard,
  FileText
} from 'lucide-react';

export const CrossCheck: React.FC = () => {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<any>(null);

  const handleSearch = () => {
    if (!search) return;
    // Mock results
    setResults({
      schedule: { policy: search, risk: 'R-9921', item: '#4', date: '2026-04-01', amount: 150.00, status: 'Pending' },
      collection: { id: 'COLL-8829', status: 'Collected', amount: 150.00, created: '2026-04-01', updated: '2026-04-02', method: 'SEPA DD' },
      ledger: { id: 'LED-7721', type: 'Debit', amount: 150.00, posted: '2026-04-02', entry: 'Premium', ref: 'INV-1122' },
      provider: { name: 'Stripe', ref: 'ch_3N92kL', amount: 150.00, status: 'Settled', timestamp: '2026-04-02 10:00' }
    });
  };

  const hasDiscrepancies = results && (
    results.schedule.amount !== results.collection.amount ||
    results.collection.amount !== results.ledger.amount ||
    results.ledger.amount !== results.provider.amount
  );

  return (
    <div className="space-y-8">
      {/* Hero Search */}
      <div className="max-w-3xl mx-auto">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-purple to-accent-lime rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex gap-2 bg-white p-2 rounded-2xl shadow-xl border border-border-main">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Enter Transaction Reference / Collection ID / Policy Reference..." 
                className="w-full bg-transparent py-4 pl-12 pr-4 text-sm font-medium outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button variant="primary" className="px-8 rounded-xl" onClick={handleSearch}>Check</Button>
          </div>
        </div>
      </div>

      {results && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Panel 
              title="Payment Schedule" 
              icon={Layers} 
              color="border-primary-purple" 
              data={[
                { label: 'Policy Ref', value: results.schedule.policy },
                { label: 'Risk Ref', value: results.schedule.risk },
                { label: 'Schedule Item', value: results.schedule.item },
                { label: 'Due Date', value: results.schedule.date },
                { label: 'Amount', value: `€${results.schedule.amount.toFixed(2)}`, highlight: true },
                { label: 'Status', value: results.schedule.status, badge: true }
              ]}
            />
            <Panel 
              title="Collections Service" 
              icon={Database} 
              color="border-accent-lime" 
              data={[
                { label: 'Collection ID', value: results.collection.id },
                { label: 'Status', value: results.collection.status, badge: true },
                { label: 'Amount', value: `€${results.collection.amount.toFixed(2)}`, highlight: true },
                { label: 'Created At', value: results.collection.created },
                { label: 'Last Updated', value: results.collection.updated },
                { label: 'Method', value: results.collection.method }
              ]}
            />
            <Panel 
              title="Shadow Ledger" 
              icon={Book} 
              color="border-dark-purple" 
              data={[
                { label: 'Ledger Entry ID', value: results.ledger.id },
                { label: 'Type', value: results.ledger.type },
                { label: 'Amount', value: `€${results.ledger.amount.toFixed(2)}`, highlight: true },
                { label: 'Posted At', value: results.ledger.posted },
                { label: 'Entry Type', value: results.ledger.entry },
                { label: 'Reference', value: results.ledger.ref }
              ]}
            />
            <Panel 
              title="Payment Provider" 
              icon={CreditCard} 
              color="border-amber-500" 
              data={[
                { label: 'Provider', value: results.provider.name },
                { label: 'Transaction Ref', value: results.provider.ref },
                { label: 'Amount', value: `€${results.provider.amount.toFixed(2)}`, highlight: true },
                { label: 'Status', value: results.provider.status, badge: true },
                { label: 'Timestamp', value: results.provider.timestamp }
              ]}
            />
          </div>

          {/* Status Banner */}
          <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 ${
            hasDiscrepancies ? 'bg-red-50 border-red-200 text-red-800' : 'bg-green-50 border-green-200 text-green-800'
          }`}>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${hasDiscrepancies ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                {hasDiscrepancies ? <AlertCircle className="w-8 h-8" /> : <CheckCircle2 className="w-8 h-8" />}
              </div>
              <div>
                <h3 className="text-xl font-bold">
                  {hasDiscrepancies ? 'Discrepancies Detected' : 'All Services Aligned'}
                </h3>
                <p className="text-sm opacity-80">
                  {hasDiscrepancies 
                    ? 'One or more fields do not match across the financial ecosystem.' 
                    : 'No discrepancies found. All financial records are consistent.'}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex gap-2 border-current hover:bg-current hover:text-white transition-colors">
                <Download className="w-4 h-4" /> Export Report
              </Button>
              {hasDiscrepancies && (
                <Button variant="primary" className="bg-red-600 border-red-600 hover:bg-red-700 text-white">
                  Raise Investigation
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Panel: React.FC<any> = ({ title, icon: Icon, color, data }) => (
  <div className={`bg-white rounded-2xl shadow-sm border-t-4 ${color} overflow-hidden`}>
    <div className="p-4 border-b border-border-main bg-bg-main/30 flex items-center gap-2">
      <Icon className="w-4 h-4 text-text-secondary" />
      <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary">{title}</h4>
    </div>
    <div className="p-4 space-y-4">
      {data.map((item: any, idx: number) => (
        <div key={idx} className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{item.label}</span>
          {item.badge ? (
            <span className="inline-flex mt-1 px-2 py-0.5 bg-bg-main border border-border-main rounded text-[10px] font-bold uppercase text-text-primary w-fit">
              {item.value}
            </span>
          ) : (
            <span className={`text-sm font-medium mt-0.5 ${item.highlight ? 'text-primary-purple font-bold font-mono' : 'text-text-primary'}`}>
              {item.value}
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
);
