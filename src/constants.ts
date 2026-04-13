import { 
  LayoutDashboard, 
  BookOpen, 
  GraduationCap, 
  User, 
  Wallet, 
  Settings, 
  ShieldCheck, 
  Users, 
  Calendar, 
  FileText, 
  Activity, 
  Database, 
  Terminal,
  ClipboardCheck,
  Briefcase,
  TrendingUp,
  Lock
} from 'lucide-react';
import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: 'LayoutDashboard', path: 'dashboard', roles: ['Applicant', 'Student', 'Teacher', 'AcademicDept', 'AQAD', 'ResourceDept', 'Accountant', 'DeputyDirector', 'Admin', 'ITOps'] },
  { label: 'Courses', icon: 'BookOpen', path: 'courses', roles: ['Student', 'Teacher', 'AcademicDept', 'AQAD'] },
  { label: 'Grades', icon: 'GraduationCap', path: 'grades', roles: ['Student', 'Teacher', 'AcademicDept'] },
  { label: 'Schedule', icon: 'Calendar', path: 'schedule', roles: ['Student', 'Teacher', 'AcademicDept'] },
  { label: 'Finances', icon: 'Wallet', path: 'finances', roles: ['Student', 'Accountant', 'DeputyDirector'] },
  { label: 'Quality Audit', icon: 'ShieldCheck', path: 'aqad', roles: ['AQAD', 'DeputyDirector'] },
  { label: 'Resources', icon: 'Briefcase', path: 'resources', roles: ['ResourceDept', 'Admin'] },
  { label: 'KPIs', icon: 'TrendingUp', path: 'kpi', roles: ['DeputyDirector'] },
  { label: 'System Admin', icon: 'Settings', path: 'admin', roles: ['Admin'] },
  { label: 'IT Ops', icon: 'Terminal', path: 'itops', roles: ['ITOps'] },
  { label: 'Profile', icon: 'User', path: 'profile', roles: ['Applicant', 'Student', 'Teacher', 'AcademicDept', 'AQAD', 'ResourceDept', 'Accountant', 'DeputyDirector', 'Admin', 'ITOps'] },
];

export const ROLE_COLORS: Record<string, string> = {
  Applicant: 'from-blue-500 to-cyan-400',
  Student: 'from-cyan-500 to-blue-400',
  Teacher: 'from-purple-500 to-pink-400',
  AcademicDept: 'from-emerald-500 to-teal-400',
  AQAD: 'from-amber-500 to-orange-400',
  ResourceDept: 'from-indigo-500 to-violet-400',
  Accountant: 'from-rose-500 to-red-400',
  DeputyDirector: 'from-slate-700 to-slate-900',
  Admin: 'from-gray-700 to-gray-900',
  ITOps: 'from-cyan-900 to-blue-900',
};
