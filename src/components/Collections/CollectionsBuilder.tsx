import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  CheckCircle2, 
  Circle, 
  ChevronRight, 
  ChevronLeft, 
  Terminal, 
  AlertCircle,
  Clock,
  Send,
  Check,
  X,
  RefreshCw
} from 'lucide-react';

type CollectionStatus = 'Created' | 'Submitted' | 'Processing' | 'Collected' | 'Rejected' | 'Refunded';

const STATUS_FLOW: CollectionStatus[] = ['Created', 'Submitted', 'Processing', 'Collected'];

export const CollectionsBuilder: React.FC = () => {
  const [status, setStatus] = useState<CollectionStatus>('Created');
  const [formData, setFormData] = useState({
    policyRef: 'POL-77281',
    amount: '150.00',
    dueDate: '2026-05-01',
    paymentMethod: 'SEPA DD',
    iban: 'IE12 BOFI 9000 0112 2334 45',
    collectionType: 'First'
  });

  const advanceStatus = () => {
    const currentIndex = STATUS_FLOW.indexOf(status);
    if (currentIndex < STATUS_FLOW.length - 1) {
      setStatus(STATUS_FLOW[currentIndex + 1]);
    }
  };

  const revertStatus = () => {
    const currentIndex = STATUS_FLOW.indexOf(status);
    if (currentIndex > 0) {
      setStatus(STATUS_FLOW[currentIndex - 1]);
    }
  };

  const collectionJson = {
    id: "COLL-99281-X",
    status: status,
    data: formData,
    metadata: {
      createdAt: "2026-04-08T16:20:00Z",
      updatedAt: new Date().toISOString(),
      version: "1.0.4"
    }
  };

  return (
    <div className="space-y-8">
      {/* Lifecycle Stepper */}
      <Card>
        <div className="flex items-center justify-between px-4">
          {STATUS_FLOW.map((s, idx) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  status === s ? 'bg-primary-purple text-white ring-4 ring-primary-purple/10' :
                  STATUS_FLOW.indexOf(status) > idx ? 'bg-accent-lime text-dark-purple' :
                  'bg-bg-main text-text-secondary border border-border-main'
                }`}>
                  {STATUS_FLOW.indexOf(status) > idx ? <Check className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${status === s ? 'text-primary-purple' : 'text-text-secondary'}`}>
                  {s}
                </span>
              </div>
              {idx < STATUS_FLOW.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${STATUS_FLOW.indexOf(status) > idx ? 'bg-accent-lime' : 'bg-border-main'}`}></div>
              )}
            </React.Fragment>
          ))}
          <div className="flex-1 h-0.5 mx-4 border-t-2 border-dashed border-border-main"></div>
          <div className="flex flex-col items-center gap-2 opacity-50">
            <div className="w-10 h-10 rounded-full bg-bg-main text-text-secondary border border-border-main flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Final State</span>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card title="Collection Details" subtitle="Manage the core attributes and lifecycle of this collection item">
            <div className="grid grid-cols-2 gap-4">
              <InputGroup label="Policy Ref" value={formData.policyRef} onChange={(v: string) => setFormData({...formData, policyRef: v})} />
              <InputGroup label="Amount (€)" type="number" value={formData.amount} onChange={(v: string) => setFormData({...formData, amount: v})} />
              <InputGroup label="Due Date" type="date" value={formData.dueDate} onChange={(v: string) => setFormData({...formData, dueDate: v})} />
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Payment Method</label>
                <select className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm outline-none">
                  <option>SEPA DD</option>
                  <option>Card</option>
                </select>
              </div>
              <div className="col-span-2">
                <InputGroup label="IBAN (for SEPA)" value={formData.iban} onChange={(v: string) => setFormData({...formData, iban: v})} />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border-main flex items-center justify-between">
              <div className="flex gap-3">
                <Button variant="ghost" onClick={revertStatus} disabled={status === 'Created'} className="flex gap-2">
                  <ChevronLeft className="w-4 h-4" /> Revert
                </Button>
                <Button variant="secondary" onClick={advanceStatus} disabled={status === 'Collected'} className="flex gap-2">
                  Advance <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex gap-3">
                <Button variant="primary" className="flex gap-2">
                  <Send className="w-4 h-4" /> Update Record
                </Button>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            <StatusActionCard label="Mark Collected" color="bg-green-50 text-green-600" icon={CheckCircle2} onClick={() => setStatus('Collected')} />
            <StatusActionCard label="Mark Rejected" color="bg-red-50 text-red-600" icon={X} onClick={() => setStatus('Rejected')} />
            <StatusActionCard label="Mark Refunded" color="bg-amber-50 text-amber-600" icon={RefreshCw} onClick={() => setStatus('Refunded')} />
          </div>
        </div>

        <div className="space-y-6">
          <Card title="JSON Preview" subtitle="Real-time view of the CosmosDB document structure">
            <div className="bg-[#1e1e1e] rounded-xl p-4 font-mono text-xs text-green-400 overflow-x-auto h-[400px]">
              <div className="flex items-center gap-2 mb-4 text-white/40 border-b border-white/10 pb-2">
                <Terminal className="w-3 h-3" />
                <span>collection_item.json</span>
              </div>
              <pre>{JSON.stringify(collectionJson, null, 2)}</pre>
            </div>
          </Card>
        </div>
      </div>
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

const StatusActionCard: React.FC<any> = ({ label, color, icon: Icon, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-xl border border-border-main flex flex-col items-center gap-2 transition-all hover:shadow-md hover:scale-105 ${color}`}
  >
    <Icon className="w-6 h-6" />
    <span className="text-[10px] font-bold uppercase tracking-tight text-center">{label}</span>
  </button>
);
