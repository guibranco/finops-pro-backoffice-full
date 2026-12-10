import React from 'react';
import { 
  Search, 
  Bell, 
  ChevronRight, 
  ShieldCheck, 
  User as UserIcon,
  Circle,
  Menu,
  X as CloseIcon
} from 'lucide-react';
import { User, NavGroup, UserRole, NavItem } from '../types';

interface SidebarProps {
  currentRole: UserRole;
  groups: NavGroup[];
  activeId: string;
  onNavigate: (id: string) => void;
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentRole, groups, activeId, onNavigate, user, isOpen, onClose }) => {
  const searchRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside 
        className={`fixed left-0 top-0 h-full w-[240px] bg-[var(--sidebar-gradient)] text-white z-50 flex flex-col shadow-xl transition-transform duration-300 lg:translate-x-0 no-print ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Main Navigation"
      >
        {/* Branding at top of sidebar */}
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <div className="w-8 h-8 bg-accent-lime rounded-lg flex items-center justify-center font-bold text-dark-purple shrink-0 shadow-sm">
            FO
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="font-bold text-sm leading-tight whitespace-nowrap">Finance Ops</p>
            <p className="text-[10px] text-muted-purple whitespace-nowrap opacity-70">Internal Tooling Platform</p>
          </div>
          <button 
            onClick={onClose}
            className="ml-auto lg:hidden p-1 text-white/60 hover:text-white"
            aria-label="Close sidebar"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="px-4 py-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-accent-lime transition-colors" />
            <input 
              ref={searchRef}
              type="text" 
              placeholder="Search modules... (⌘K)" 
              className="w-full bg-white/10 border-none rounded-lg py-2 pl-10 pr-4 text-xs text-white placeholder:text-white/30 focus:ring-1 focus:ring-accent-lime/50 transition-all outline-none"
              aria-label="Search modules"
            />
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-2 pb-20 scrollbar-thin scrollbar-thumb-white/10">
          {groups.map((group) => (
            <div key={group.label} className="mb-6">
              <h4 className="px-4 mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-accent-lime">
                {group.label}
              </h4>
              <ul className="space-y-0.5" role="list">
                {group.items.map((item) => {
                  const hasAccess = item.roles.includes(currentRole);
                  const isActive = activeId === item.id;
                  
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          if (hasAccess) {
                            onNavigate(item.id);
                            onClose();
                          }
                        }}
                        disabled={!hasAccess}
                        aria-current={isActive ? 'page' : undefined}
                        aria-label={`Navigate to ${item.label}`}
                        className={`w-full flex items-center px-4 py-2 rounded-md transition-all duration-200 group relative outline-none focus-visible:ring-1 focus-visible:ring-accent-lime ${
                          isActive 
                            ? 'bg-white/10 text-white font-bold' 
                            : hasAccess 
                              ? 'text-muted-purple hover:bg-white/5 hover:text-white' 
                              : 'opacity-30 cursor-not-allowed text-muted-purple'
                        }`}
                      >
                        <item.icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-accent-lime' : ''}`} />
                        <span className="ml-3 text-[13px] whitespace-nowrap overflow-hidden text-ellipsis">
                          {item.label}
                        </span>
                        {!hasAccess && (
                          <ShieldCheck className="w-3 h-3 ml-auto opacity-50" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 bg-black/20 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-lime/20 flex items-center justify-center">
              <UserIcon className="w-4 h-4 text-accent-lime" />
            </div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-bold text-white truncate">{user.role.replace('_', ' ')}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Circle className="w-1.5 h-1.5 fill-accent-lime text-accent-lime" />
                <span className="text-[9px] text-accent-lime font-bold uppercase tracking-wider">Online</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

interface TopbarProps {
  user: User;
  onRoleSwitch: () => void;
  onMenuClick: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ user, onRoleSwitch, onMenuClick }) => {
  return (
    <header className="h-16 w-full bg-[var(--sidebar-gradient)] text-white flex items-center justify-between px-4 lg:px-8 fixed top-0 left-0 z-50 shadow-lg no-print">
      {/* Left Branding */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-white/60 hover:text-white"
          aria-label="Open navigation menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="w-8 h-8 bg-accent-lime rounded-lg flex items-center justify-center font-bold text-dark-purple shrink-0 shadow-sm">
          FO
        </div>
        <div className="flex flex-col hidden sm:flex">
          <h1 className="text-lg font-bold tracking-tight leading-none">Finance Ops</h1>
          <p className="text-[10px] text-muted-purple font-medium tracking-wide mt-0.5">
            Internal Tooling Platform
          </p>
        </div>
      </div>

      {/* Right User Info & Toggle */}
      <div className="flex items-center gap-3 lg:gap-6">
        {/* Role Toggle Switch */}
        <div className="flex items-center bg-black/20 rounded-full p-1 border border-white/10">
          <button 
            onClick={onRoleSwitch}
            aria-label="Switch to IT Engineer role"
            className={`px-2 lg:px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
              user.role === 'IT_ENGINEER' 
                ? 'bg-accent-lime text-dark-purple shadow-sm' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            IT
          </button>
          <button 
            onClick={onRoleSwitch}
            aria-label="Switch to Finance User role"
            className={`px-2 lg:px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
              user.role === 'FINANCE_USER' 
                ? 'bg-primary-purple text-white shadow-sm' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            FIN
          </button>
        </div>

        <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

        <div className="flex items-center gap-2 lg:gap-4">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold leading-none">{user.name}</p>
            <p className="text-[10px] text-muted-purple font-medium mt-1 uppercase tracking-wider">
              {user.role.replace('_', ' ')}
            </p>
          </div>
          
          <div className="relative">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/10 border-2 border-accent-lime flex items-center justify-center text-white font-bold shadow-sm text-xs lg:text-sm">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 lg:w-3.5 lg:h-3.5 rounded-full border-2 border-dark-purple ${
              user.role === 'IT_ENGINEER' ? 'bg-accent-lime' : 'bg-primary-purple'
            }`}></div>
          </div>
        </div>
      </div>
    </header>
  );
};

interface LayoutProps {
  user: User;
  onRoleSwitch: () => void;
  groups: NavGroup[];
  activeId: string;
  onNavigate: (id: string) => void;
  openTabs: NavItem[];
  onCloseTab: (id: string, e: React.MouseEvent) => void;
  children: React.ReactNode;
  breadcrumb: string;
  title: string;
  subtitle: string;
}

export const TabBar: React.FC<{ 
  tabs: NavItem[], 
  activeId: string, 
  onNavigate: (id: string) => void,
  onCloseTab: (id: string, e: React.MouseEvent) => void
}> = ({ tabs, activeId, onNavigate, onCloseTab }) => {
  return (
    <div className="h-10 bg-dark-purple border-b border-white/10 flex items-center px-4 gap-1 overflow-x-auto no-scrollbar no-print">
      {tabs.map((tab) => {
        const isActive = activeId === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`h-8 px-3 flex items-center gap-2 rounded-t-lg transition-all text-[11px] font-bold uppercase tracking-wider whitespace-nowrap group ${
              isActive 
                ? 'bg-bg-main text-primary-purple' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className={`w-3 h-3 ${isActive ? 'text-primary-purple' : 'text-white/40'}`} />
            {tab.label}
            {tabs.length > 1 && (
              <CloseIcon 
                className={`w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity ${isActive ? 'opacity-40' : ''}`}
                onClick={(e) => onCloseTab(tab.id, e)}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export const Layout: React.FC<LayoutProps> = ({ 
  user, 
  onRoleSwitch, 
  groups, 
  activeId, 
  onNavigate, 
  openTabs,
  onCloseTab,
  children,
  breadcrumb,
  title,
  subtitle
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-bg-main flex">
      <div className="fixed top-0 left-0 right-0 z-50 no-print">
        <Topbar user={user} onRoleSwitch={onRoleSwitch} onMenuClick={() => setIsSidebarOpen(true)} />
        <TabBar tabs={openTabs} activeId={activeId} onNavigate={onNavigate} onCloseTab={onCloseTab} />
      </div>
      
      <Sidebar 
        user={user}
        currentRole={user.role} 
        groups={groups}
        activeId={activeId}
        onNavigate={onNavigate}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex-1 lg:ml-[240px] pt-[104px] flex flex-col h-screen overflow-hidden">
        {/* Print Header */}
        <div className="print-only p-8 border-b-2 border-primary-purple mb-8">
          <h1 className="text-3xl font-bold text-primary-purple">Finance Ops Platform</h1>
          <p className="text-sm text-gray-500 mt-2">Internal Financial Report | Generated on {new Date().toLocaleDateString()}</p>
        </div>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6" id="main-content">
          <div className="max-w-7xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-4 no-print" aria-label="Breadcrumb">
              <span>{breadcrumb}</span>
            </nav>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-xl lg:text-2xl font-bold text-dark-purple tracking-tight">{title}</h1>
              <p className="text-text-secondary text-sm mt-1">{subtitle}</p>
            </div>

            {/* Content */}
            <section aria-label={title}>
              {children}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};
