import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Search, AlertTriangle, ShieldAlert, HelpCircle, CheckCircle2 } from 'lucide-react';

export const RegisterChargeback: React.FC = () => {
  const [searchId, setSearchId] = useState('');
  const [collection, setCollection] = useState<any>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({
    ref: '',
    amount: '',
    date: '',
    reason: 'UNAUTHORISED',
    notes: ''
  });

  const handleLoad = () => {
    if (!searchId) return;
    setCollection({
      id: searchId,
      amount: 150.00,
      date: '2026-03-15',
      policy: 'POL-99281',
      status: 'Collected'
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card title="Register Chargeback" subtitle="Lookup a collection item and register a bank-initiated chargeback">
        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Enter Collection Item ID..." 
              className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </div>
          <Button variant="primary" onClick={handleLoad}>Lookup</Button>
        </div>

        {collection && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-bg-main rounded-xl border border-border-main">
              <SummaryItem label="Policy" value={collection.policy} />
              <SummaryItem label="Amount" value={`€${collection.amount.toFixed(2)}`} />
              <SummaryItem label="Date" value={collection.date} />
              <SummaryItem label="Status" value={collection.status} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Chargeback Reference" value={formData.ref} onChange={(v: string) => setFormData({...formData, ref: v})} />
                <InputGroup label="Chargeback Amount (€)" type="number" value={formData.amount} onChange={(v: string) => setFormData({...formData, amount: v})} />
                <InputGroup label="Date Received" type="date" value={formData.date} onChange={(v: string) => setFormData({...formData, date: v})} />
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reason Code</label>
                  <select 
                    className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-lime"
                    value={formData.reason}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  >
                    <option value="UNAUTHORISED">Unauthorised Transaction</option>
                    <option value="CANCELLED">Subscription Cancelled</option>
                    <option value="NOT_RECOGNISED">Transaction Not Recognised</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Additional Notes</label>
                  <textarea 
                    className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-lime h-24 resize-none"
                    placeholder="Provide details about the chargeback notification..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-border-main flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-600">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-tight">This will reverse the collection record</span>
                </div>
                <Button variant="primary" type="submit" className="px-12">Register Chargeback</Button>
              </div>
            </form>
          </div>
        )}
      </Card>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark-purple/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Confirm Chargeback</h3>
              <p className="text-text-secondary text-sm mt-2">
                You are about to register a chargeback of <span className="font-bold text-red-600">€{parseFloat(formData.amount).toFixed(2)}</span>. This will mark the original collection as <strong>Rejected</strong> and trigger reconciliation workflows.
              </p>
            </div>
            <div className="p-4 bg-bg-main flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setShowConfirm(false)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={() => setShowConfirm(false)}>Confirm & Register</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SummaryItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div>
    <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</p>
    <p className="text-sm font-bold text-text-primary">{value}</p>
  </div>
);

const InputGroup: React.FC<any> = ({ label, value, onChange, type = "text" }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</label>
    <input 
      type={type}
      className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);
