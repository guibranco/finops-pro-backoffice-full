import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  Search, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft, 
  AlertCircle,
  FileText,
  Check
} from 'lucide-react';

interface ScheduleItem {
  id: string;
  dueDate: string;
  amount: number;
  selected: boolean;
}

export const PSRefundsBuilder: React.FC = () => {
  const [step, setStep] = useState(1);
  const [policyRef, setPolicyRef] = useState('');
  const [policyData, setPolicyData] = useState<any>(null);
  const [items, setItems] = useState<ScheduleItem[]>([]);

  const handleLoadPolicy = () => {
    if (!policyRef) return;
    // Mock policy data
    setPolicyData({
      policyRef: policyRef,
      riskRef: 'RISK-88291',
      term: '12 Months',
      premium: 1200.00
    });
    // Mock schedule items
    setItems([
      { id: 'ITEM-001', dueDate: '2026-01-01', amount: 100.00, selected: false },
      { id: 'ITEM-002', dueDate: '2026-02-01', amount: 100.00, selected: false },
      { id: 'ITEM-003', dueDate: '2026-03-01', amount: 100.00, selected: false },
      { id: 'ITEM-004', dueDate: '2026-04-01', amount: 100.00, selected: false },
    ]);
    setStep(2);
  };

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const selectedItems = items.filter(i => i.selected);
  const totalRefund = selectedItems.reduce((acc, i) => acc + i.amount, 0);

  return (
    <div className="space-y-8">
      {/* Step Indicator */}
      <div className="flex items-center justify-center max-w-2xl mx-auto">
        <StepItem number={1} label="Select Policy" active={step === 1} completed={step > 1} />
        <div className={`flex-1 h-0.5 mx-4 ${step > 1 ? 'bg-accent-lime' : 'bg-border-main'}`}></div>
        <StepItem number={2} label="Select Items" active={step === 2} completed={step > 2} />
        <div className={`flex-1 h-0.5 mx-4 ${step > 2 ? 'bg-accent-lime' : 'bg-border-main'}`}></div>
        <StepItem number={3} label="Review & Submit" active={step === 3} completed={step > 3} />
      </div>

      {step === 1 && (
        <Card title="Policy Selection" subtitle="Enter a policy reference to load its payment schedule">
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
            <Button variant="primary" onClick={handleLoadPolicy}>Load Policy</Button>
          </div>
        </Card>
      )}

      {step === 2 && policyData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card title="Select Items for Refund" subtitle="Choose the instalments you wish to reverse">
              <div className="overflow-x-auto border border-border-main rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-bg-main">
                    <tr>
                      <th className="px-4 py-3 w-10"></th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Item ID</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Due Date</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Original Amount</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Refund Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-main">
                    {items.map((item) => (
                      <tr 
                        key={item.id} 
                        className={`transition-colors cursor-pointer ${item.selected ? 'bg-red-50/30' : 'hover:bg-bg-main/30'}`}
                        onClick={() => toggleItem(item.id)}
                      >
                        <td className="px-4 py-3">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                            item.selected ? 'bg-accent-lime border-accent-lime' : 'border-border-main bg-white'
                          }`}>
                            {item.selected && <Check className="w-3 h-3 text-dark-purple" />}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm font-mono text-text-primary">{item.id}</td>
                        <td className="px-4 py-3 text-sm text-text-primary">{item.dueDate}</td>
                        <td className="px-4 py-3 text-sm text-text-primary">€{item.amount.toFixed(2)}</td>
                        <td className={`px-4 py-3 text-sm font-bold font-mono ${item.selected ? 'text-red-600' : 'text-text-secondary opacity-40'}`}>
                          {item.selected ? `-€${item.amount.toFixed(2)}` : '€0.00'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 flex items-center justify-between p-4 bg-bg-main rounded-lg border border-border-main">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Total Refund Amount</p>
                  <p className="text-2xl font-bold text-red-600">-€{totalRefund.toFixed(2)}</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button variant="primary" disabled={selectedItems.length === 0} onClick={() => setStep(3)}>
                    Review Refund <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card title="Policy Summary">
              <div className="space-y-4">
                <SummaryItem label="Policy Ref" value={policyData.policyRef} />
                <SummaryItem label="Risk Ref" value={policyData.riskRef} />
                <SummaryItem label="Policy Term" value={policyData.term} />
                <SummaryItem label="Total Premium" value={`€${policyData.premium.toFixed(2)}`} />
              </div>
            </Card>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-3xl mx-auto space-y-6">
          <Card title="Review & Submit" subtitle="Final check of the refund items to be created">
            <div className="space-y-6">
              <div className="bg-bg-main p-4 rounded-lg border border-border-main grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Reference</p>
                  <p className="text-lg font-bold text-text-primary">{policyData.policyRef}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Total Refund</p>
                  <p className="text-lg font-bold text-red-600">-€{totalRefund.toFixed(2)}</p>
                </div>
              </div>

              <div className="overflow-x-auto border border-border-main rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-bg-main">
                    <tr>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Item ID</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Original</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Refund Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-main">
                    {selectedItems.map((item) => (
                      <tr key={item.id}>
                        <td className="px-4 py-3 text-sm font-mono text-text-primary">{item.id}</td>
                        <td className="px-4 py-3 text-sm text-text-primary">€{item.amount.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm font-bold text-red-600">-€{item.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex gap-4 pt-4">
                <Button variant="ghost" onClick={() => setStep(2)} className="flex gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back to Selection
                </Button>
                <Button variant="primary" className="flex-1">Confirm & Submit Refund</Button>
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

const SummaryItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-center py-2 border-b border-border-main/50 last:border-0">
    <span className="text-xs text-text-secondary">{label}</span>
    <span className="text-sm font-bold text-text-primary">{value}</span>
  </div>
);
