import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Search, Terminal, RefreshCw, ArrowRight, Database } from 'lucide-react';

export const ConvertToResubmission: React.FC = () => {
  const [searchId, setSearchId] = useState('');
  const [itemJson, setItemJson] = useState<any>(null);
  const [resubJson, setResubJson] = useState<any>(null);

  const handleLoad = () => {
    if (!searchId) return;
    const mockItem = {
      id: searchId,
      type: "CollectionItem",
      status: "Rejected",
      policyRef: "POL-99281",
      amount: 150.00,
      failureReason: "Insufficient Funds",
      metadata: { source: "SEPA_DD_PAIN008" }
    };
    setItemJson(mockItem);
    setResubJson(null);
  };

  const handleConvert = () => {
    const newResub = {
      ...itemJson,
      id: `RESUB-${itemJson.id}`,
      type: "ResubmissionItem",
      status: "Pending",
      originalItemId: itemJson.id,
      resubmissionCount: 1,
      convertedAt: new Date().toISOString()
    };
    setResubJson(newResub);
  };

  return (
    <div className="space-y-6">
      <Card title="Convert to Resubmission" subtitle="Transform a rejected collection item into a new resubmission record">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Enter CosmosDB Collection Item ID..." 
              className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </div>
          <Button variant="primary" onClick={handleLoad}>Load Item</Button>
        </div>
      </Card>

      {itemJson && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-300">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Original Collection Item</h4>
              <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-[9px] font-bold uppercase">Rejected</span>
            </div>
            <div className="bg-[#1e1e1e] rounded-xl p-4 font-mono text-[10px] text-green-400 overflow-x-auto h-[350px]">
              <pre>{JSON.stringify(itemJson, null, 2)}</pre>
            </div>
            <Button variant="primary" className="w-full flex gap-2" onClick={handleConvert}>
              <RefreshCw className="w-4 h-4" /> Convert to Resubmission
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">New Resubmission Item</h4>
              {resubJson && <span className="px-2 py-0.5 bg-accent-lime/10 text-dark-lime rounded text-[9px] font-bold uppercase">Pending</span>}
            </div>
            {resubJson ? (
              <div className="bg-[#1e1e1e] rounded-xl p-4 font-mono text-[10px] text-accent-lime overflow-x-auto h-[350px] border-2 border-accent-lime/20">
                <pre>{JSON.stringify(resubJson, null, 2)}</pre>
              </div>
            ) : (
              <div className="h-[350px] border-2 border-dashed border-border-main rounded-xl flex flex-col items-center justify-center text-center opacity-30">
                <ArrowRight className="w-8 h-8 mb-2" />
                <p className="text-xs font-bold uppercase tracking-wider">Click Convert to Generate</p>
              </div>
            )}
            {resubJson && (
              <Button variant="secondary" className="w-full flex gap-2">
                <Database className="w-4 h-4" /> Persist to CosmosDB
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
