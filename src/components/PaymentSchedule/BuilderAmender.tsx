import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { 
  Plus, 
  RotateCcw, 
  Save, 
  Send, 
  Download, 
  Search, 
  Edit2, 
  Check, 
  X,
  AlertCircle
} from 'lucide-react';

interface ScheduleItem {
  id: number;
  dueDate: string;
  amount: number;
  type: 'Premium' | 'Refund';
  status: 'Pending' | 'Collected' | 'Failed';
}

export const BuilderAmender: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'builder' | 'amender'>('builder');
  
  return (
    <div className="space-y-6">
      {/* Module Tabs */}
      <div className="flex border-b border-border-main">
        <button
          onClick={() => setActiveTab('builder')}
          className={`px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === 'builder' 
              ? 'border-accent-lime text-dark-purple' 
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Builder
        </button>
        <button
          onClick={() => setActiveTab('amender')}
          className={`px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === 'amender' 
              ? 'border-accent-lime text-dark-purple' 
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          Amender
        </button>
      </div>

      {activeTab === 'builder' ? <BuilderTab /> : <AmenderTab />}
    </div>
  );
};

const BuilderTab: React.FC = () => {
  const [formData, setFormData] = useState({
    policyRef: '',
    riskRef: '',
    premiumAmount: '',
    frequency: 'Monthly',
    inceptionDate: '',
    expiryDate: '',
    paymentMethod: 'SEPA DD',
    policyTerm: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  const validateField = (name: string, value: string) => {
    if (!value) {
      setErrors(prev => ({ ...prev, [name]: 'This field is required' }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleGenerate = () => {
    // Simple mock generation
    const amount = parseFloat(formData.premiumAmount) || 0;
    const count = formData.frequency === 'Monthly' ? 12 : 1;
    const perInstalment = (amount / count).toFixed(2);
    
    const newSchedule: ScheduleItem[] = Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      dueDate: `2026-${(i + 1).toString().padStart(2, '0')}-01`,
      amount: parseFloat(perInstalment),
      type: 'Premium',
      status: 'Pending'
    }));
    
    setSchedule(newSchedule);
  };

  const handleClear = () => {
    setFormData({
      policyRef: '',
      riskRef: '',
      premiumAmount: '',
      frequency: 'Monthly',
      inceptionDate: '',
      expiryDate: '',
      paymentMethod: 'SEPA DD',
      policyTerm: ''
    });
    setErrors({});
    setSchedule([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Column: Form */}
      <Card title="Policy / Risk Details" subtitle="Enter policy information to generate a schedule">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputGroup 
            label="Policy Reference" 
            name="policyRef" 
            value={formData.policyRef} 
            error={errors.policyRef}
            onChange={(e) => setFormData({...formData, policyRef: e.target.value})}
            onBlur={() => validateField('policyRef', formData.policyRef)}
          />
          <InputGroup 
            label="Risk Reference" 
            name="riskRef" 
            value={formData.riskRef} 
            error={errors.riskRef}
            onChange={(e) => setFormData({...formData, riskRef: e.target.value})}
            onBlur={() => validateField('riskRef', formData.riskRef)}
          />
          <InputGroup 
            label="Premium Amount (€)" 
            name="premiumAmount" 
            type="number"
            value={formData.premiumAmount} 
            error={errors.premiumAmount}
            onChange={(e) => setFormData({...formData, premiumAmount: e.target.value})}
            onBlur={() => validateField('premiumAmount', formData.premiumAmount)}
          />
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Payment Frequency</label>
            <select 
              className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
              value={formData.frequency}
              onChange={(e) => setFormData({...formData, frequency: e.target.value})}
            >
              <option>Monthly</option>
              <option>Annual</option>
            </select>
          </div>
          <InputGroup 
            label="Inception Date" 
            name="inceptionDate" 
            type="date"
            value={formData.inceptionDate} 
            error={errors.inceptionDate}
            onChange={(e) => setFormData({...formData, inceptionDate: e.target.value})}
            onBlur={() => validateField('inceptionDate', formData.inceptionDate)}
          />
          <InputGroup 
            label="Expiry Date" 
            name="expiryDate" 
            type="date"
            value={formData.expiryDate} 
            error={errors.expiryDate}
            onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
            onBlur={() => validateField('expiryDate', formData.expiryDate)}
          />
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Payment Method</label>
            <select 
              className="w-full bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
              value={formData.paymentMethod}
              onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
            >
              <option>SEPA DD</option>
              <option>Card</option>
            </select>
          </div>
          <InputGroup 
            label="Policy Term" 
            name="policyTerm" 
            placeholder="e.g. 1 Year"
            value={formData.policyTerm} 
            error={errors.policyTerm}
            onChange={(e) => setFormData({...formData, policyTerm: e.target.value})}
            onBlur={() => validateField('policyTerm', formData.policyTerm)}
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" onClick={handleGenerate} className="flex gap-2">
            <Plus className="w-4 h-4" /> Generate Schedule
          </Button>
          <Button variant="secondary" className="flex gap-2">
            <Save className="w-4 h-4" /> Save Draft
          </Button>
          <Button variant="ghost" onClick={handleClear} className="flex gap-2">
            <RotateCcw className="w-4 h-4" /> Clear
          </Button>
        </div>
      </Card>

      {/* Right Column: Preview */}
      <Card title="Generated Schedule Preview" subtitle="Review the calculated instalments before submitting">
        {schedule.length > 0 ? (
          <div className="space-y-6">
            <div className="overflow-x-auto border border-border-main rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead className="bg-bg-main">
                  <tr>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">#</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Due Date</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Amount (€)</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Type</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Status</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-main">
                  {schedule.map((item) => (
                    <tr key={item.id} className="hover:bg-bg-main/30 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-text-primary">{item.id}</td>
                      <td className="px-4 py-3 text-sm text-text-primary">{item.dueDate}</td>
                      <td className="px-4 py-3 text-sm font-mono font-bold text-text-primary">€{item.amount.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-text-primary">{item.type}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                          item.status === 'Pending' ? 'bg-accent-lime/10 text-dark-lime border-accent-lime/20' :
                          item.status === 'Collected' ? 'bg-green-50 text-green-600 border-green-100' :
                          'bg-red-50 text-red-600 border-red-100'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-primary-purple hover:underline text-xs font-bold">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-bg-main/50 font-bold">
                  <tr>
                    <td colSpan={2} className="px-4 py-3 text-sm text-text-primary">Summary</td>
                    <td className="px-4 py-3 text-sm text-text-primary">€{parseFloat(formData.premiumAmount || '0').toFixed(2)}</td>
                    <td colSpan={3} className="px-4 py-3 text-[10px] text-text-secondary uppercase tracking-tight">
                      {schedule.length} Instalments • {formData.frequency} • {formData.paymentMethod}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" className="flex gap-2">
                <Send className="w-4 h-4" /> Submit to Service
              </Button>
              <Button variant="ghost" className="flex gap-2">
                <Download className="w-4 h-4" /> Export JSON
              </Button>
            </div>
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center opacity-40">
            <RotateCcw className="w-12 h-12 mb-4" />
            <p className="text-sm font-medium">No schedule generated yet.<br/>Fill in the details and click "Generate Schedule".</p>
          </div>
        )}
      </Card>
    </div>
  );
};

const AmenderTab: React.FC = () => {
  const [search, setSearch] = useState('');
  const [loadedSchedule, setLoadedSchedule] = useState<ScheduleItem[] | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleSearch = () => {
    // Mock load
    if (search) {
      setLoadedSchedule([
        { id: 1, dueDate: '2026-01-01', amount: 120.50, type: 'Premium', status: 'Collected' },
        { id: 2, dueDate: '2026-02-01', amount: 120.50, type: 'Premium', status: 'Pending' },
        { id: 3, dueDate: '2026-03-01', amount: 120.50, type: 'Premium', status: 'Pending' },
      ]);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Enter Policy Reference or Schedule ID" 
              className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="primary" onClick={handleSearch}>Load Schedule</Button>
        </div>
      </Card>

      {loadedSchedule && (
        <Card title="Amend Schedule" subtitle={`Editing schedule for ${search}`}>
          <div className="overflow-x-auto border border-border-main rounded-lg mb-6">
            <table className="w-full text-left border-collapse">
              <thead className="bg-bg-main">
                <tr>
                  <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">#</th>
                  <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Due Date</th>
                  <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Amount (€)</th>
                  <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Type</th>
                  <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Status</th>
                  <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main">
                {loadedSchedule.map((item) => (
                  <tr key={item.id} className="hover:bg-bg-main/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-text-primary">{item.id}</td>
                    <td className="px-4 py-3 text-sm text-text-primary">
                      {editingId === item.id ? (
                        <input type="date" defaultValue={item.dueDate} className="bg-white border border-border-main rounded px-2 py-1 text-xs" />
                      ) : item.dueDate}
                    </td>
                    <td className="px-4 py-3 text-sm font-mono font-bold text-text-primary">
                      {editingId === item.id ? (
                        <input type="number" defaultValue={item.amount} className="bg-white border border-border-main rounded px-2 py-1 text-xs w-24" />
                      ) : `€${item.amount.toFixed(2)}`}
                    </td>
                    <td className="px-4 py-3 text-sm text-text-primary">{item.type}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                        item.status === 'Pending' ? 'bg-accent-lime/10 text-dark-lime border-accent-lime/20' :
                        item.status === 'Collected' ? 'bg-green-50 text-green-600 border-green-100' :
                        'bg-red-50 text-red-600 border-red-100'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {editingId === item.id ? (
                        <div className="flex justify-end gap-2">
                          <button onClick={() => setEditingId(null)} className="p-1 text-dark-lime hover:bg-accent-lime/10 rounded"><Check className="w-4 h-4" /></button>
                          <button onClick={() => setEditingId(null)} className="p-1 text-red-500 hover:bg-red-50 rounded"><X className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <button onClick={() => setEditingId(item.id)} className="p-1 text-primary-purple hover:bg-primary-purple/10 rounded"><Edit2 className="w-4 h-4" /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-3">
            <Button variant="primary">Save Changes</Button>
            <Button variant="ghost" onClick={() => setLoadedSchedule(null)}>Cancel</Button>
          </div>
        </Card>
      )}
    </div>
  );
};

const InputGroup: React.FC<any> = ({ label, error, ...props }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</label>
    <div className="relative">
      <input 
        className={`w-full bg-bg-main border rounded-lg px-3 py-2 text-sm focus:ring-1 outline-none transition-all ${
          error ? 'border-red-500 focus:ring-red-500' : 'border-border-main focus:ring-accent-lime'
        }`}
        {...props}
      />
      {error && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500" title={error}>
          <AlertCircle className="w-4 h-4" />
        </div>
      )}
    </div>
    {error && <p className="text-[10px] text-red-500 font-bold">{error}</p>}
  </div>
);
