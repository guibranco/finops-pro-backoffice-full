import React, { useState } from 'react';
import { Card, Button } from '../UI';
import { Search, Filter, ChevronDown, ChevronUp, Clock, Terminal, Activity } from 'lucide-react';

interface LogEvent {
  id: string;
  timestamp: string;
  service: string;
  type: string;
  message: string;
  payload: any;
}

export const FlowAnalyser: React.FC = () => {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [events, setEvents] = useState<LogEvent[]>([]);

  const handleSearch = () => {
    if (!search) return;
    setEvents([
      { 
        id: '1', 
        timestamp: '2026-04-08 15:20:01', 
        service: 'Policy Admin', 
        type: 'POLICY_CREATED', 
        message: 'New policy created in PAS',
        payload: { policyId: search, owner: 'John Doe', premium: 1200 }
      },
      { 
        id: '2', 
        timestamp: '2026-04-08 15:20:05', 
        service: 'PS Service', 
        type: 'SCHEDULE_GENERATE_REQ', 
        message: 'Request received to generate schedule',
        payload: { source: 'PAS', trigger: 'NEW_POLICY' }
      },
      { 
        id: '3', 
        timestamp: '2026-04-08 15:20:12', 
        service: 'PS Service', 
        type: 'SCHEDULE_CREATED', 
        message: 'Payment schedule successfully persisted',
        payload: { scheduleId: 'SCH-9921', instalments: 12 }
      },
      { 
        id: '4', 
        timestamp: '2026-04-08 15:21:00', 
        service: 'Auth Service', 
        type: 'TOKEN_VALIDATED', 
        message: 'System token validated for background job',
        payload: { scope: 'internal_ops' }
      },
    ]);
  };

  const serviceColors: Record<string, string> = {
    'Policy Admin': 'bg-primary-purple text-white',
    'PS Service': 'bg-accent-lime text-dark-purple',
    'Auth Service': 'bg-dark-purple text-white',
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Policy Reference / Collection ID</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input 
                type="text" 
                placeholder="Search logs..." 
                className="w-full bg-bg-main border border-border-main rounded-lg py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-accent-lime outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <Button variant="primary" onClick={handleSearch}>Analyse Flow</Button>
        </div>

        <div className="mt-6 pt-6 border-t border-border-main flex flex-wrap gap-4">
          <FilterSelect label="Service" options={['All Services', 'Policy Admin', 'PS Service', 'Auth Service']} />
          <FilterSelect label="Event Type" options={['All Types', 'Created', 'Updated', 'Deleted', 'Error']} />
          <FilterSelect label="Date Range" options={['Last 24 Hours', 'Last 7 Days', 'Custom']} />
        </div>
      </Card>

      {events.length > 0 ? (
        <div className="relative pl-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border-main">
          <div className="space-y-8">
            {events.map((event) => (
              <div key={event.id} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-[29px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-primary-purple z-10"></div>
                
                <div className="bg-white border border-border-main rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div 
                    className="p-4 flex items-center justify-between cursor-pointer"
                    onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-text-secondary" />
                          <span className="text-[10px] font-bold text-text-secondary uppercase">{event.timestamp}</span>
                        </div>
                        <h4 className="font-bold text-text-primary mt-1">{event.message}</h4>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${serviceColors[event.service] || 'bg-bg-main'}`}>
                        {event.service}
                      </span>
                      <span className="px-2 py-0.5 bg-bg-main border border-border-main rounded text-[9px] font-bold uppercase text-text-secondary">
                        {event.type}
                      </span>
                    </div>
                    {expandedId === event.id ? <ChevronUp className="w-4 h-4 text-text-secondary" /> : <ChevronDown className="w-4 h-4 text-text-secondary" />}
                  </div>

                  {expandedId === event.id && (
                    <div className="px-4 pb-4 border-t border-border-main bg-bg-main/30">
                      <div className="mt-4 bg-[#1e1e1e] rounded-lg p-4 font-mono text-xs text-green-400 overflow-x-auto">
                        <div className="flex items-center gap-2 mb-2 text-white/40 border-b border-white/10 pb-2">
                          <Terminal className="w-3 h-3" />
                          <span>Event Payload (JSON)</span>
                        </div>
                        <pre>{JSON.stringify(event.payload, null, 2)}</pre>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Card className="py-20 flex flex-col items-center justify-center text-center opacity-40">
          <Activity className="w-12 h-12 mb-4" />
          <p className="text-sm font-medium">No flow data analyzed yet.<br/>Search for a policy or collection ID to see the event timeline.</p>
        </Card>
      )}
    </div>
  );
};

const FilterSelect: React.FC<{ label: string, options: string[] }> = ({ label, options }) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{label}</label>
    <select className="bg-white border border-border-main rounded-lg px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-accent-lime">
      {options.map(opt => <option key={opt}>{opt}</option>)}
    </select>
  </div>
);
