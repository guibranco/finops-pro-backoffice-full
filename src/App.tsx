import React, { useState, useMemo } from 'react';
import { Layout } from './components/Layout';
import { User, NavGroup, NavItem } from './types';
import { Card, Button, RoleGuard } from './components/UI';
import { 
  FileText, 
  Search, 
  ShieldCheck, 
  Database, 
  Activity,
  ArrowRightLeft,
  FileCode,
  History,
  PlusCircle,
  Key,
  Hash,
  FileSearch,
  RefreshCw,
  ArrowRight,
  Layers,
  AlertCircle,
  Home
} from 'lucide-react';
import { BuilderAmender } from './components/PaymentSchedule/BuilderAmender';
import { Viewer } from './components/PaymentSchedule/Viewer';
import { Comparer } from './components/PaymentSchedule/Comparer';
import { FlowAnalyser } from './components/PaymentSchedule/FlowAnalyser';
import { PSRefundsBuilder } from './components/Refunds/PSRefundsBuilder';
import { AdHocRefund } from './components/Refunds/AdHocRefund';
import { Resubmissions } from './components/Refunds/Resubmissions';
import { ManualRefundRegistration } from './components/Refunds/ManualRefundRegistration';
import { CollectionsBuilder } from './components/Collections/CollectionsBuilder';
import { CollectionsFromRefunds } from './components/Collections/CollectionsFromRefunds';
import { RegisterChargeback } from './components/Collections/RegisterChargeback';
import { RegisterManualRefund as RegisterManualRefundCollection } from './components/Collections/RegisterManualRefund';
import { ConvertToResubmission } from './components/Collections/ConvertToResubmission';
import { ConvertToSEPA } from './components/Collections/ConvertToSEPA';
import { LedgerResubmissions } from './components/Ledger/LedgerResubmissions';
import { CrossCheck } from './components/Ledger/CrossCheck';
import { Dashboard } from './components/Dashboard/Dashboard';
import { ToastProvider } from './context/ToastContext';

// --- 404 Page Component ---
const NotFound: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
    <div className="w-24 h-24 bg-primary-purple/10 text-primary-purple rounded-full flex items-center justify-center mb-6">
      <ShieldCheck className="w-12 h-12" />
    </div>
    <h2 className="text-4xl font-bold text-dark-purple tracking-tight mb-2">404</h2>
    <h3 className="text-xl font-bold text-text-primary mb-4">Page Not Found</h3>
    <p className="text-text-secondary text-sm max-w-md mb-8">
      The module you are looking for does not exist or has been moved. 
      Please check the sidebar or return to the dashboard.
    </p>
    <Button variant="primary" onClick={onBack}>Back to Dashboard</Button>
  </div>
);

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Platform',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    ]
  },
  {
    label: 'Payment Schedule',
    items: [
      { id: 'ps-builder', label: 'Builder / Amender', icon: FileCode, roles: ['IT_ENGINEER'] },
      { id: 'ps-viewer', label: 'Viewer (3 Sources)', icon: Search, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
      { id: 'ps-comparer', label: 'Comparer', icon: ArrowRightLeft, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
      { id: 'ps-flow', label: 'Flow Analyser', icon: Activity, roles: ['IT_ENGINEER'] },
    ]
  },
  {
    label: 'Refunds',
    items: [
      { id: 'ref-builder', label: 'PS Refunds Builder', icon: Layers, roles: ['IT_ENGINEER'] },
      { id: 'ref-adhoc', label: 'AD-HOC Refund', icon: PlusCircle, roles: ['IT_ENGINEER'] },
      { id: 'ref-resub', label: 'Resubmissions', icon: RefreshCw, roles: ['IT_ENGINEER'] },
      { id: 'ref-manual', label: 'Manual Refund Registration', icon: FileText, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    ]
  },
  {
    label: 'Collections',
    items: [
      { id: 'coll-builder', label: 'Builder (Lifecycle)', icon: History, roles: ['IT_ENGINEER'] },
      { id: 'coll-from-ps', label: 'From PS Refunds', icon: ArrowRight, roles: ['IT_ENGINEER'] },
      { id: 'coll-chargeback', label: 'Register Chargeback', icon: AlertCircle, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
      { id: 'coll-manual', label: 'Register Manual Refund', icon: FileText, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
      { id: 'coll-to-resub', label: 'Convert to Resubmission', icon: RefreshCw, roles: ['IT_ENGINEER'] },
      { id: 'coll-to-pain', label: 'Convert to PAIN 008', icon: FileCode, roles: ['IT_ENGINEER'] },
    ]
  },
  {
    label: 'SEPA DD',
    items: [
      { id: 'sepa-hashes', label: 'SHA256 Hashes', icon: Hash, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
      { id: 'sepa-passwords', label: 'SFTP Passwords', icon: Key, roles: ['IT_ENGINEER'] },
      { id: 'sepa-xml', label: 'View XML File', icon: FileSearch, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    ]
  },
  {
    label: 'Ledger & Reconciliation',
    items: [
      { id: 'ledger-resub', label: 'Ledger Resubmissions', icon: RefreshCw, roles: ['IT_ENGINEER'] },
      { id: 'ledger-cross', label: 'Cross-Check', icon: ShieldCheck, roles: ['IT_ENGINEER', 'FINANCE_USER'] },
    ]
  }
];

// Helper to find item by ID
const findNavItem = (id: string): { group: string, item: NavItem } | null => {
  for (const group of NAV_GROUPS) {
    const item = group.items.find(i => i.id === id);
    if (item) return { group: group.label, item };
  }
  return null;
};

const INITIAL_USER: User = {
  name: 'Alex Rivera',
  email: 'alex.rivera@insurance-co.com',
  role: 'IT_ENGINEER',
};

export default function App() {
  const [user, setUser] = useState<User>(INITIAL_USER);
  const [openTabs, setOpenTabs] = useState<NavItem[]>([NAV_GROUPS[0].items[0]]); // Dashboard by default
  const [activeId, setActiveId] = useState('dashboard');

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev.role === 'IT_ENGINEER' ? 'FINANCE_USER' : 'IT_ENGINEER'
    }));
  };

  const activeInfo = useMemo(() => findNavItem(activeId), [activeId]);

  // Handle Navigation (Opening Tabs)
  const handleNavigate = (id: string) => {
    const info = findNavItem(id);
    if (info) {
      if (!openTabs.find(tab => tab.id === id)) {
        setOpenTabs(prev => [...prev, info.item]);
      }
      setActiveId(id);
    }
  };

  // Handle Closing Tabs
  const handleCloseTab = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (openTabs.length === 1) return; // Keep at least one tab

    const newTabs = openTabs.filter(tab => tab.id !== id);
    setOpenTabs(newTabs);

    if (activeId === id) {
      setActiveId(newTabs[newTabs.length - 1].id);
    }
  };

  // Update Page Title
  React.useEffect(() => {
    if (activeInfo) {
      document.title = `Finance Ops | ${activeInfo.item.label}`;
    } else {
      document.title = 'Finance Ops | Not Found';
    }
  }, [activeInfo]);

  // If user switches to Finance and is on an IT-only page, redirect to first accessible page
  React.useEffect(() => {
    if (activeInfo && !activeInfo.item.roles.includes(user.role)) {
      // Find first accessible item
      for (const group of NAV_GROUPS) {
        const firstAccessible = group.items.find(i => i.roles.includes(user.role));
        if (firstAccessible) {
          handleNavigate(firstAccessible.id);
          break;
        }
      }
    }
  }, [user.role, activeInfo]);

  const renderContent = () => {
    if (!activeInfo) return <NotFound onBack={() => handleNavigate('dashboard')} />;

    return (
      <RoleGuard userRole={user.role} allowedRoles={activeInfo.item.roles}>
        {(() => {
          switch (activeId) {
            case 'dashboard':
              return <Dashboard user={user} onNavigate={handleNavigate} />;
            case 'ps-builder':
              return <BuilderAmender />;
            case 'ps-viewer':
              return <Viewer />;
            case 'ps-comparer':
              return <Comparer />;
            case 'ps-flow':
              return <FlowAnalyser />;
            case 'ref-builder':
              return <PSRefundsBuilder />;
            case 'ref-adhoc':
              return <AdHocRefund />;
            case 'ref-resub':
              return <Resubmissions />;
            case 'ref-manual':
              return <ManualRefundRegistration />;
            case 'coll-builder':
              return <CollectionsBuilder />;
            case 'coll-from-ps':
              return <CollectionsFromRefunds />;
            case 'coll-chargeback':
              return <RegisterChargeback />;
            case 'coll-manual':
              return <RegisterManualRefundCollection />;
            case 'coll-to-resub':
              return <ConvertToResubmission />;
            case 'coll-to-pain':
              return <ConvertToSEPA />;
            case 'ledger-resub':
              return <LedgerResubmissions />;
            case 'ledger-cross':
              return <CrossCheck />;
            default:
              return (
                <div className="space-y-6">
                  <Card title="Module Overview" subtitle="Current status and recent activity for this module.">
                    <div className="py-12 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 bg-bg-main rounded-full flex items-center justify-center mb-4">
                        {activeInfo && <activeInfo.item.icon className="w-8 h-8 text-primary-purple" />}
                      </div>
                      <h3 className="text-lg font-bold text-text-primary">
                        {activeInfo?.item.label}
                      </h3>
                      <p className="text-text-secondary text-sm max-w-md mt-2">
                        This module is currently under development. The interface will allow users to perform complex financial operations according to the business logic of the insurance platform.
                      </p>
                      <div className="mt-8 flex gap-3">
                        <Button variant="primary">Initialize Module</Button>
                        <Button variant="ghost">View Documentation</Button>
                      </div>
                    </div>
                  </Card>
                </div>
              );
          }
        })()}
      </RoleGuard>
    );
  };

  return (
    <ToastProvider>
      <Layout 
        user={user} 
        onRoleSwitch={toggleRole}
        groups={NAV_GROUPS}
        activeId={activeId}
        onNavigate={handleNavigate}
        openTabs={openTabs}
        onCloseTab={handleCloseTab}
        breadcrumb={`${activeInfo?.group} / ${activeInfo?.item.label}`}
        title={activeInfo?.item.label || ''}
        subtitle={`Manage and monitor ${activeInfo?.item.label.toLowerCase()} operations for the insurance platform.`}
      >
        {renderContent()}
      </Layout>
    </ToastProvider>
  );
}
