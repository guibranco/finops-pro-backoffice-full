import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Search, RefreshCw, HelpCircle, ShieldAlert } from 'lucide-react';

export const RegisterManualRefund: React.FC = () => {
  const [searchId, setSearchId] = useState('');
  const [collection, setCollection] = useState<any>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    date: '',
    ref: '',
    reason: 'OVERPAYMENT'
  });

  const handleLoad = () => {
    if (!searchId) return;
    setCollection({
      id: searchId,
      amount: 150.00,
      policy: 'POL-99281',
      status: 'Collected'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card title="Register Manual Refund" subtitle="Lookup a collection and register a refund processed outside the system">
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
            <div className="p-4 bg-bg-main rounded-xl border border-border-main flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Collection Summary</p>
                <p className="text-sm font-bold text-text-primary">{collection.id} • {collection.policy} • €{collection.amount.toFixed(2)}</p>
              </div>
              <span className="px-2 py-1 bg-green-50 text-green-600 border border-green-100 rounded text-[10px] font-bold uppercase">
                {collection.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Refund Amount (€)" type="number" value={formData.amount} onChange={(v: string) => setFormData({...formData, amount: v})} />
              <InputGroup label="Refund Date" type="date" value={formData.date} onChange={(v: string) => setFormData({...formData, date: v})} />
              <InputGroup label="Reference Number" value={formData.ref} onChange={(v: string) => setFormData({...formData, ref: v})} />
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reason</label>
                <select 
                  className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-accent-lime"
                  value={formData.reason}
                  onChange={(e) => setFormData({...formData, reason: e.target.value})}
                >
                  <option value="OVERPAYMENT">Overpayment</option>
                  <option value="CANCELLATION">Cancellation</option>
                  <option value="DUPLICATE">Duplicate Collection</option>
                </select>
              </div>
            </div>

            <div className="pt-6 border-t border-border-main flex justify-end">
              <Button variant="primary" className="px-12" onClick={() => setShowConfirm(true)}>Register Manual Refund</Button>
            </div>
          </div>
        )}
      </Card>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark-purple/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Confirm Manual Refund</h3>
              <p className="text-text-secondary text-sm mt-2">
                Registering a manual refund of <span className="font-bold text-red-600">€{parseFloat(formData.amount).toFixed(2)}</span>. This action is irreversible and will be logged for audit.
              </p>
            </div>
            <div className="p-4 bg-bg-main flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setShowConfirm(false)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={() => setShowConfirm(false)}>Confirm</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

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
