import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle, 
  ShieldAlert,
  Info
} from 'lucide-react';

export const ManualRefundRegistration: React.FC = () => {
  const [formData, setFormData] = useState({
    collectionId: '',
    amount: '',
    date: '',
    reasonCode: 'OVERPAYMENT',
    reasonText: '',
    reference: ''
  });
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const confirmSubmit = () => {
    // Mock submit
    setShowConfirm(false);
    alert('Refund registered successfully!');
    setFormData({
      collectionId: '',
      amount: '',
      date: '',
      reasonCode: 'OVERPAYMENT',
      reasonText: '',
      reference: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card title="Manual Refund Registration" subtitle="Register a refund that was processed outside of the automated flow">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Collection Item ID</label>
              <input 
                required
                type="text" 
                placeholder="e.g. COLL-88291"
                className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={formData.collectionId}
                onChange={(e) => setFormData({...formData, collectionId: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Refund Amount (€)</label>
              <input 
                required
                type="number" 
                step="0.01"
                placeholder="0.00"
                className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Refund Date</label>
              <input 
                required
                type="date" 
                className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reason Code</label>
              <select 
                className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={formData.reasonCode}
                onChange={(e) => setFormData({...formData, reasonCode: e.target.value})}
              >
                <option value="OVERPAYMENT">Overpayment</option>
                <option value="CANCELLATION">Policy Cancellation</option>
                <option value="RERATE">Mid-Term Adjustment (Rerate)</option>
                <option value="OTHER">Other (Specify below)</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reason Details / Reference Number</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="Reference Number (e.g. BANK-TX-123)"
                  className="flex-1 bg-bg-main border border-border-main rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                  value={formData.reference}
                  onChange={(e) => setFormData({...formData, reference: e.target.value})}
                />
                <textarea 
                  placeholder="Additional notes..."
                  className="flex-[2] bg-bg-main border border-border-main rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-accent-lime outline-none h-10 resize-none"
                  value={formData.reasonText}
                  onChange={(e) => setFormData({...formData, reasonText: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border-main flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-600">
              <ShieldAlert className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-tight">Requires Finance Approval</span>
            </div>
            <Button variant="primary" type="submit" className="px-12">Register Refund</Button>
          </div>
        </form>
      </Card>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark-purple/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Confirm Registration</h3>
              <p className="text-text-secondary text-sm mt-2">
                You are about to manually register a refund of <span className="font-bold text-red-600">€{parseFloat(formData.amount).toFixed(2)}</span> for collection <span className="font-bold text-text-primary">{formData.collectionId}</span>.
              </p>
              
              <div className="mt-6 bg-bg-main rounded-xl p-4 text-left space-y-2 border border-border-main">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Date:</span>
                  <span className="font-bold text-text-primary">{formData.date}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Reason:</span>
                  <span className="font-bold text-text-primary">{formData.reasonCode}</span>
                </div>
                {formData.reference && (
                  <div className="flex justify-between text-xs">
                    <span className="text-text-secondary">Ref:</span>
                    <span className="font-bold text-text-primary">{formData.reference}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="p-4 bg-bg-main flex gap-3">
              <Button variant="ghost" className="flex-1" onClick={() => setShowConfirm(false)}>Cancel</Button>
              <Button variant="primary" className="flex-1" onClick={confirmSubmit}>Confirm & Submit</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
