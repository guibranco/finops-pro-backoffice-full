import React from 'react';
import { 
  TrendingUp, 
  AlertCircle, 
  Activity, 
  ShieldAlert, 
  Lock, 
  ArrowRight,
  FileText,
  Search,
  Diff,
  RefreshCw,
  Database,
  FileCode,
  Layers,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { Card, Button, Badge } from '../UI';
import { User, UserRole, NavItem } from '../../types';

interface DashboardProps {
  user: User;
  onNavigate: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const currentDate = new Date().toLocaleDateString('en-GB', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  const stats = [
    { label: 'Pending Collections Today', value: '1,284', trend: '+12%', icon: Activity, color: 'text-accent-lime' },
    { label: 'Failed Resubmissions', value: '14', trend: 'High Priority', icon: AlertCircle, color: 'text-red-500', alert: true },
    { label: 'Ledger Transactions (Today)', value: '8,492', trend: '+5.2%', icon: Layers, color: 'text-primary-purple' },
    { label: 'Open Chargebacks', value: '23', trend: 'Requires Review', icon: ShieldAlert, color: 'text-amber-500' },
  ];

  const shortcuts = [
    { id: 'ps-builder', name: 'PS Builder', desc: 'Generate and amend payment schedules.', icon: FileText, roles: ['IT_ENGINEER'] },
    { id: 'ps-viewer', name: 'PS Viewer', desc: 'Unified view of policy and payment data.', icon: Search, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    { id: 'ledger-cross', name: 'Cross-Check', desc: 'Reconcile data across services.', icon: Diff, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    { id: 'ref-builder', name: 'Refunds Builder', desc: 'Create and manage policy refunds.', icon: RefreshCw, roles: ['IT_ENGINEER'] },
    { id: 'coll-builder', name: 'Collections Builder', desc: 'Manage collection item lifecycles.', icon: Database, roles: ['IT_ENGINEER'] },
    { id: 'coll-chargeback', name: 'Register Chargeback', desc: 'Log and track bank chargebacks.', icon: ShieldAlert, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    { id: 'coll-to-pain', name: 'SEPA DD Viewer', desc: 'Generate PAIN.008 XML files.', icon: FileCode, roles: ['IT_ENGINEER'] },
    { id: 'ledger-resub', name: 'Ledger Resubmit', desc: 'Retry failed ledger transactions.', icon: RefreshCw, roles: ['IT_ENGINEER'] },
  ];

  const recentActivity = [
    { action: 'Schedule Generated', ref: 'POL-99281', user: 'Alex Rivera', time: '10 mins ago', status: 'success' },
    { action: 'Refund Submitted', ref: 'REF-11223', user: 'Sarah Chen', time: '25 mins ago', status: 'pending' },
    { action: 'Chargeback Logged', ref: 'CB-88291', user: 'Alex Rivera', time: '1 hour ago', status: 'processing' },
    { action: 'XML Exported', ref: 'PAIN-008-X', user: 'System', time: '2 hours ago', status: 'success' },
    { action: 'Ledger Resubmit', ref: 'TX-88291', user: 'Alex Rivera', time: '3 hours ago', status: 'failed' },
    { action: 'Policy Rerate', ref: 'POL-10293', user: 'Sarah Chen', time: '4 hours ago', status: 'success' },
    { action: 'Manual Refund', ref: 'MREF-992', user: 'Alex Rivera', time: '5 hours ago', status: 'success' },
    { action: 'Schedule Amended', ref: 'POL-88271', user: 'Sarah Chen', time: '6 hours ago', status: 'success' },
    { action: 'Collection Created', ref: 'COLL-112', user: 'System', time: '7 hours ago', status: 'success' },
    { action: 'Auth Success', ref: 'USR-AR', user: 'Alex Rivera', time: '8 hours ago', status: 'success' },
  ];

  const systems = [
    { name: 'Payment Schedule Service', status: 'online' },
    { name: 'Collections Service', status: 'online' },
    { name: 'Payment Gateway', status: 'online' },
    { name: 'Shadow Ledger', status: 'offline' },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-dark-purple tracking-tight">
            Good morning, {user.name.split(' ')[0]}
          </h2>
          <p className="text-text-secondary text-sm font-medium flex items-center gap-2 mt-1">
            <CheckCircle2 className="w-4 h-4 text-accent-lime" />
            {currentDate}
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-border-main shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Access Level:</span>
          <Badge variant={user.role === 'IT_ENGINEER' ? 'success' : 'refunded'}>
            {user.role.replace('_', ' ')}
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border-t-4 border-accent-lime relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">{stat.label}</p>
                <h3 className={`text-2xl font-bold mt-1 ${stat.alert ? 'text-red-600' : 'text-text-primary'}`}>{stat.value}</h3>
              </div>
              <div className={`p-2 rounded-lg bg-bg-main ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5">
              <TrendingUp className={`w-3 h-3 ${stat.alert ? 'text-red-500' : 'text-accent-lime'}`} />
              <span className={`text-[10px] font-bold uppercase ${stat.alert ? 'text-red-500' : 'text-accent-lime'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Access Panel */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-primary">Quick Access Modules</h3>
          <span className="text-[10px] font-bold text-text-secondary uppercase">8 Modules Available</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {shortcuts.map((module) => {
            const hasAccess = module.roles.includes(user.role);
            return (
              <div 
                key={module.id}
                className={`bg-white rounded-xl p-5 border-l-4 shadow-sm transition-all ${
                  hasAccess 
                    ? 'border-primary-purple hover:shadow-md hover:-translate-y-1 cursor-pointer' 
                    : 'border-gray-200 opacity-60 grayscale'
                }`}
                onClick={() => hasAccess && onNavigate(module.id)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className={`p-2 rounded-lg ${hasAccess ? 'bg-primary-purple/10 text-primary-purple' : 'bg-gray-100 text-gray-400'}`}>
                    <module.icon className="w-5 h-5" />
                  </div>
                  {!hasAccess && <Lock className="w-3 h-3 text-gray-400" />}
                </div>
                <h4 className="text-sm font-bold text-text-primary">{module.name}</h4>
                <p className="text-[11px] text-text-secondary mt-1 leading-relaxed h-8 line-clamp-2">
                  {module.desc}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className={`text-[9px] font-bold uppercase tracking-wider ${hasAccess ? 'text-primary-purple' : 'text-gray-400'}`}>
                    {hasAccess ? 'Open Module' : 'Restricted'}
                  </span>
                  {hasAccess && <ArrowRight className="w-3 h-3 text-primary-purple" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <Card title="Recent Platform Activity" subtitle="Real-time log of operations across all modules.">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-main">
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Action</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Reference</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">User</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Time</th>
                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-main">
              {recentActivity.map((item, idx) => (
                <tr key={idx} className="hover:bg-bg-main/30 transition-colors">
                  <td className="py-3 px-4 text-xs font-bold text-text-primary">{item.action}</td>
                  <td className="py-3 px-4 text-xs font-mono text-text-secondary">{item.ref}</td>
                  <td className="py-3 px-4 text-xs text-text-primary">{item.user}</td>
                  <td className="py-3 px-4 text-xs text-text-secondary">{item.time}</td>
                  <td className="py-3 px-4">
                    <Badge variant={item.status as any}>{item.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-center">
          <button className="text-[10px] font-bold uppercase tracking-widest text-primary-purple hover:underline">
            View All Platform Activity
          </button>
        </div>
      </Card>

      {/* System Status Bar */}
      <div className="fixed bottom-0 left-[240px] right-0 h-10 bg-white border-t border-border-main px-6 flex items-center justify-between z-30">
        <div className="flex items-center gap-6">
          <span className="text-[9px] font-bold uppercase tracking-widest text-text-secondary">System Health:</span>
          {systems.map((sys, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <Circle className={`w-1.5 h-1.5 fill-current ${sys.status === 'online' ? 'text-accent-lime' : 'text-red-500'}`} />
              <span className="text-[9px] font-bold text-text-primary uppercase">{sys.name}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-bold text-text-secondary uppercase">Last Sync: Just Now</span>
          <RefreshCw className="w-3 h-3 text-text-secondary animate-spin-slow" />
        </div>
      </div>
    </div>
  );
};
