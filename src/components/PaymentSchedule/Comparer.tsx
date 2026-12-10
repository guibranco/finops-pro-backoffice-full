import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Diff, ArrowRightLeft, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface CompareItem {
  id: number;
  date: string;
  amount: number;
}

export const Comparer: React.FC = () => {
  const [sourceA, setSourceA] = useState('Policy Admin');
  const [sourceB, setSourceB] = useState('PS Service');
  const [dataA, setDataA] = useState<CompareItem[]>([]);
  const [dataB, setDataB] = useState<CompareItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleCompare = () => {
    setDataA([
      { id: 1, date: '2026-01-01', amount: 100 },
      { id: 2, date: '2026-02-01', amount: 100 },
      { id: 3, date: '2026-03-01', amount: 100 },
    ]);
    setDataB([
      { id: 1, date: '2026-01-01', amount: 100 },
      { id: 2, date: '2026-02-05', amount: 100 }, // Discrepancy
      { id: 3, date: '2026-03-01', amount: 105 }, // Discrepancy
    ]);
    setIsLoaded(true);
  };

  const diffCount = dataA.reduce((acc, item, idx) => {
    const other = dataB[idx];
    if (!other || item.date !== other.date || item.amount !== other.amount) return acc + 1;
    return acc;
  }, 0);

  return (
    <div className="space-y-6">
      {isLoaded && (
        <div className="bg-white border border-border-main rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className={`p-2 rounded-lg ${diffCount > 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
              <Diff className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-text-primary">Comparison Results</p>
              <p className="text-xs text-text-secondary">Comparing {sourceA} vs {sourceB}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
              diffCount > 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
            }`}>
              {diffCount} Differences Found
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:block">
          <div className="bg-white border border-border-main rounded-full p-2 shadow-md">
            <ArrowRightLeft className="w-5 h-5 text-primary-purple" />
          </div>
        </div>

        <ComparePanel 
          title="Source A" 
          source={sourceA} 
          setSource={setSourceA} 
          data={dataA} 
          otherData={dataB}
          onLoad={handleCompare}
        />
        <ComparePanel 
          title="Source B" 
          source={sourceB} 
          setSource={setSourceB} 
          data={dataB} 
          otherData={dataA}
          onLoad={handleCompare}
        />
      </div>
    </div>
  );
};

const ComparePanel: React.FC<any> = ({ title, source, setSource, data, otherData, onLoad }) => {
  return (
    <Card title={title}>
      <div className="flex gap-3 mb-6">
        <select 
          className="flex-1 bg-bg-main border border-border-main rounded-lg px-3 py-2 text-sm outline-none"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        >
          <option>Policy Admin</option>
          <option>Rerates</option>
          <option>PS Service</option>
        </select>
        <Button variant="secondary" onClick={onLoad}>Load</Button>
      </div>

      <div className="overflow-x-auto border border-border-main rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead className="bg-bg-main">
            <tr>
              <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">#</th>
              <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Date</th>
              <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-main">
            {data.length > 0 ? (
              data.map((item: any, idx: number) => {
                const other = otherData[idx];
                const dateDiff = other && item.date !== other.date;
                const amountDiff = other && item.amount !== other.amount;

                return (
                  <tr key={item.id} className="hover:bg-bg-main/30 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-text-primary">{item.id}</td>
                    <td className={`px-4 py-3 text-sm ${dateDiff ? 'bg-red-50 text-red-700 font-bold' : 'text-text-primary'}`}>
                      {item.date}
                      {dateDiff && <AlertTriangle className="w-3 h-3 inline ml-1" />}
                    </td>
                    <td className={`px-4 py-3 text-sm font-mono ${amountDiff ? 'bg-amber-50 text-amber-700 font-bold' : 'text-text-primary'}`}>
                      €{item.amount.toFixed(2)}
                      {amountDiff && <AlertTriangle className="w-3 h-3 inline ml-1" />}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={3} className="px-4 py-12 text-center text-sm text-text-secondary italic">
                  Select source and load data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
