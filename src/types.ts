import { LucideIcon } from 'lucide-react';

export type UserRole = 'IT_ENGINEER' | 'FINANCE_USER';

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  roles: UserRole[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}
