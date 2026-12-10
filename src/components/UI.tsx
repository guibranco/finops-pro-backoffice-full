import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[var(--lime-gradient)] text-white shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] focus:ring-accent-lime',
    secondary: 'bg-primary-purple text-white shadow-sm hover:bg-dark-purple hover:scale-[1.02] active:scale-[0.98] focus:ring-primary-purple',
    ghost: 'bg-white border border-border-main text-text-primary hover:bg-bg-main focus:ring-border-main',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, title, subtitle, className = '', footer }) => {
  return (
    <div className={`bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden ${className}`}>
      {(title || subtitle) && (
        <div className="px-6 py-4 border-b border-border-main">
          {title && <h3 className="text-lg font-semibold text-text-primary">{title}</h3>}
          {subtitle && <p className="text-sm text-text-secondary mt-1">{subtitle}</p>}
        </div>
      )}
      <div className="px-6 py-4">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-3 bg-bg-main/50 border-t border-border-main">
          {footer}
        </div>
      )}
    </div>
  );
};

// --- Badge Component ---
type BadgeVariant = 'pending' | 'success' | 'failed' | 'processing' | 'refunded' | 'unknown';

export const Badge: React.FC<{ variant: BadgeVariant, children: React.ReactNode }> = ({ variant, children }) => {
  const styles = {
    pending: 'bg-accent-lime/10 text-dark-lime border-accent-lime/20',
    success: 'bg-green-50 text-green-700 border-green-100',
    failed: 'bg-red-50 text-red-600 border-red-100',
    processing: 'bg-amber-50 text-amber-600 border-amber-100',
    refunded: 'bg-primary-purple/10 text-primary-purple border-primary-purple/20',
    unknown: 'bg-gray-50 text-gray-500 border-gray-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[variant]}`}>
      {children}
    </span>
  );
};

// --- Skeleton Component ---
export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="space-y-4">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex gap-4">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 w-24" />
      </div>
    ))}
  </div>
);

// --- Spinner Component ---
export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };
  return (
    <div className={`${sizes[size]} border-primary-purple/20 border-t-primary-purple rounded-full animate-spin`}></div>
  );
};

export const LoadingOverlay: React.FC = () => (
  <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center rounded-xl">
    <Spinner />
  </div>
);

// --- Empty State Component ---
import { FolderOpen } from 'lucide-react';
export const EmptyState: React.FC<{ message: string, ctaLabel?: string, onCta?: () => void }> = ({ message, ctaLabel, onCta }) => (
  <div className="py-12 flex flex-col items-center justify-center text-center">
    <div className="w-16 h-16 bg-bg-main rounded-full flex items-center justify-center mb-4">
      <FolderOpen className="w-8 h-8 text-text-secondary opacity-40" />
    </div>
    <p className="text-text-secondary text-sm max-w-xs">{message}</p>
    {ctaLabel && onCta && (
      <Button variant="primary" size="sm" className="mt-4" onClick={onCta}>{ctaLabel}</Button>
    )}
  </div>
);

// --- Modal Component ---
import { X as CloseIcon } from 'lucide-react';
import { motion as m, AnimatePresence as AP } from 'motion/react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  onConfirm?: () => void;
  confirmLabel?: string;
  confirmVariant?: 'primary' | 'secondary';
  children?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  description, 
  onConfirm, 
  confirmLabel = 'Confirm',
  confirmVariant = 'primary',
  children 
}) => {
  // Close on escape
  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { e.key === 'Escape' && onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AP>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <m.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark-purple/40 backdrop-blur-sm"
          />
          <m.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-text-primary">{title}</h3>
                <button onClick={onClose} className="text-text-secondary hover:text-text-primary transition-colors">
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              {description && <p className="text-text-secondary text-sm mb-6">{description}</p>}
              {children}
            </div>
            {(onConfirm || onClose) && (
              <div className="p-4 bg-bg-main flex gap-3">
                <Button variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
                {onConfirm && (
                  <Button variant={confirmVariant} className="flex-1" onClick={onConfirm}>{confirmLabel}</Button>
                )}
              </div>
            )}
          </m.div>
        </div>
      )}
    </AP>
  );
};

// --- Role Guard Component ---
import { ShieldAlert } from 'lucide-react';
import { UserRole } from '../types';

export const RoleGuard: React.FC<{ userRole: UserRole, allowedRoles: UserRole[], children: React.ReactNode }> = ({ userRole, allowedRoles, children }) => {
  if (!allowedRoles.includes(userRole)) {
    return (
      <Card className="max-w-2xl mx-auto mt-12">
        <div className="py-12 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-text-primary">Access Restricted</h3>
          <p className="text-text-secondary text-sm mt-2 max-w-sm">
            You do not have the required permissions to view this module. 
            Required roles: <span className="font-bold text-primary-purple">{allowedRoles.join(', ')}</span>
          </p>
          <div className="mt-8">
            <Button variant="ghost" onClick={() => window.location.reload()}>Refresh Application</Button>
          </div>
        </div>
      </Card>
    );
  }
  return <>{children}</>;
};

// --- JSON Viewer Component ---
import { Terminal } from 'lucide-react';

export const JSONViewer: React.FC<{ data: any, title?: string }> = ({ data, title = 'Data Preview' }) => {
  const [collapsed, setCollapsed] = React.useState(false);
  
  return (
    <div className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-white/10">
      <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Terminal className="w-3 h-3 text-white/40" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">{title}</span>
        </div>
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="text-[10px] font-bold uppercase text-white/40 hover:text-white/80 transition-colors"
        >
          {collapsed ? 'Expand' : 'Collapse'}
        </button>
      </div>
      {!collapsed && (
        <div className="p-4 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[400px]">
          <pre className="text-green-400">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
