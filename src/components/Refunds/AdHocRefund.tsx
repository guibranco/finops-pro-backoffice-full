import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  Search, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft, 
  AlertCircle,
  Check,
  Edit3
} from 'lucide-react';

export const AdHocRefund: React.FC = () => {
  const [step, setStep] = useState(1);
  const [policyRef, setPolicyRef] = useState('');
  const [items, setItems] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [refundAmount, setRefundAmount] = useState('');
  const [reason, setReason] = useState('');

  const handleLoad = () => {
    if (!policyRef) return;
    setItems([
      { id: 'ITEM-001', dueDate: '2026-01-01', amount: 100.00 },
      { id: 'ITEM-002', dueDate: '2026-02-01', amount: 100.00 },
    ]);
    setStep(2);
  };

  const selectedItem = items.find(i => i.id === selectedId);

  return (
    <div className="space-y-8">
      {/* Step Indicator */}
      <div className="flex items-center justify-center max-w-2xl mx-auto">
        <StepItem number={1} label="Select Policy" active={step === 1} completed={step > 1} />
        <div className={`flex-1 h-0.5 mx-4 ${step > 1 ? 'bg-accent-lime' : 'bg-border-main'}`}></div>
        <StepItem number={2} label="Configure Refund" active={step === 2} completed={step > 2} />
        <div className={`flex-1 h-0.5 mx-4 ${step > 2 ? 'bg-accent-lime' : 'bg-border-main'}`}></div>
        <StepItem number={3} label="Review" active={step === 3} completed={step > 3} />
      </div>

      {step === 1 && (
        <Card title="Policy Selection" subtitle="Enter policy reference to start ad-hoc refund">
          <div className="flex gap-4 max-w-md">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input 
                type="text" 
                placeholder="e.g. POL-123456" 
                className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={policyRef}
                onChange={(e) => setPolicyRef(e.target.value)}
              />
            </div>
            <Button variant="primary" onClick={handleLoad}>Load</Button>
          </div>
        </Card>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card title="Select Item" subtitle="Choose the instalment to override">
            <div className="space-y-3">
              {items.map(item => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedId === item.id 
                      ? 'bg-primary-purple/5 border-primary-purple ring-1 ring-primary-purple' 
                      : 'bg-white border-border-main hover:border-primary-purple/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold text-text-primary">{item.id}</p>
                      <p className="text-[10px] text-text-secondary">Due: {item.dueDate}</p>
                    </div>
                    <p className="font-mono font-bold text-text-primary">€{item.amount.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Refund Details" subtitle="Manually override the refund amount and provide reason">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Refund Amount (€)</label>
                <input 
                  type="number" 
                  className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                  placeholder="0.00"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                />
                {selectedItem && (
                  <p className="text-[10px] text-text-secondary italic">Original amount: €{selectedItem.amount.toFixed(2)}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Notes / Reason</label>
                <textarea 
                  className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-accent-lime outline-none h-24 resize-none"
                  placeholder="Describe the reason for this ad-hoc refund..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
              <div className="pt-4 flex gap-3">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button 
                  variant="primary" 
                  className="flex-1"
                  disabled={!selectedId || !refundAmount || !reason}
                  onClick={() => setStep(3)}
                >
                  Review Refund
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {step === 3 && selectedItem && (
        <div className="max-w-2xl mx-auto">
          <Card title="Review Ad-Hoc Refund">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6 bg-bg-main p-4 rounded-xl border border-border-main">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Ref</p>
                  <p className="text-sm font-bold text-text-primary">{policyRef}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Target Item</p>
                  <p className="text-sm font-bold text-text-primary">{selectedItem.id}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Original Amount</p>
                  <p className="text-sm font-bold text-text-primary">€{selectedItem.amount.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Refund Amount</p>
                  <p className="text-lg font-bold text-red-600">-€{parseFloat(refundAmount).toFixed(2)}</p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reasoning</p>
                <div className="p-3 bg-white border border-border-main rounded-lg text-sm text-text-primary italic">
                  "{reason}"
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="ghost" onClick={() => setStep(2)} className="flex gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </Button>
                <Button variant="primary" className="flex-1">Submit Ad-Hoc Refund</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

const StepItem: React.FC<{ number: number, label: string, active: boolean, completed: boolean }> = ({ number, label, active, completed }) => (
  <div className="flex flex-col items-center gap-2">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
      completed ? 'bg-accent-lime text-dark-purple' : 
      active ? 'bg-primary-purple text-white ring-4 ring-primary-purple/10' : 
      'bg-bg-main text-text-secondary border border-border-main'
    }`}>
      {completed ? <CheckCircle2 className="w-6 h-6" /> : number}
    </div>
    <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'text-primary-purple' : 'text-text-secondary'}`}>
      {label}
    </span>
  </div>
);
