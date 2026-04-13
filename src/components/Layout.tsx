import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  LogOut, 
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
  Lock,
  Search,
  Bell,
  ChevronDown
} from 'lucide-react';
import { User as UserType, UserRole } from '../types';
import { NAV_ITEMS, ROLE_COLORS } from '../constants';
import { cn } from '../lib/utils';
import { Button } from './UI/Button';

const IconMap: Record<string, any> = {
  LayoutDashboard, BookOpen, GraduationCap, User, Wallet, Settings, ShieldCheck, Users, Calendar, FileText, Activity, Database, Terminal, ClipboardCheck, Briefcase, TrendingUp, Lock
};

interface LayoutProps {
  children: React.ReactNode;
  user: UserType;
  onLogout: () => void;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  onLogout, 
  onRoleChange,
  activeTab,
  setActiveTab
}) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const roles: UserRole[] = [
    'Applicant', 'Student', 'Teacher', 'AcademicDept', 'AQAD', 
    'ResourceDept', 'Accountant', 'DeputyDirector', 'Admin', 'ITOps'
  ];

  const filteredNavItems = NAV_ITEMS.filter(item => item.roles.includes(user.role));

  return (
    <div className="flex h-screen overflow-hidden bg-itu-bg">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarCollapsed ? 80 : 260 }}
        className="relative z-30 flex flex-col border-r border-itu-cyan/10 bg-itu-card/50 backdrop-blur-xl"
      >
        <div className="flex items-center h-16 px-6 border-b border-itu-cyan/10">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded bg-itu-cyan text-itu-bg">
              <Terminal size={20} />
            </div>
            {!isSidebarCollapsed && (
              <span className="text-xl font-bold tracking-tighter text-itu-cyan">ITU PORTAL</span>
            )}
          </div>
        </div>

        <div className="flex-1 px-4 py-6 overflow-y-auto">
          {/* Role Switcher */}
          <div className="mb-8">
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className={cn(
                  "flex items-center w-full gap-3 p-2 rounded-lg border border-itu-cyan/20 bg-itu-bg/50 transition-all hover:border-itu-cyan/50",
                  !isSidebarCollapsed ? "justify-between" : "justify-center"
                )}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className={cn("w-2 h-2 rounded-full bg-gradient-to-br", ROLE_COLORS[user.role])} />
                  {!isSidebarCollapsed && (
                    <span className="text-xs font-medium truncate text-itu-cyan-light">{user.role}</span>
                  )}
                </div>
                {!isSidebarCollapsed && <ChevronDown size={14} className="text-itu-cyan/50" />}
              </button>

              <AnimatePresence>
                {isRoleDropdownOpen && !isSidebarCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute left-0 right-0 z-50 mt-2 overflow-hidden border rounded-lg shadow-2xl bg-itu-card border-itu-cyan/20"
                  >
                    {roles.map((role) => (
                      <button
                        key={role}
                        onClick={() => {
                          onRoleChange(role);
                          setIsRoleDropdownOpen(false);
                        }}
                        className={cn(
                          "flex items-center w-full gap-3 px-4 py-2 text-xs transition-colors hover:bg-itu-cyan/10",
                          user.role === role ? "text-itu-cyan bg-itu-cyan/5" : "text-itu-cyan/60"
                        )}
                      >
                        <div className={cn("w-2 h-2 rounded-full bg-gradient-to-br", ROLE_COLORS[role])} />
                        {role}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <nav className="space-y-1">
            {filteredNavItems.map((item) => {
              const Icon = IconMap[item.icon];
              const isActive = activeTab === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => setActiveTab(item.path)}
                  className={cn(
                    "flex items-center w-full gap-4 px-3 py-3 rounded-lg transition-all group",
                    isActive 
                      ? "bg-itu-cyan/10 text-itu-cyan border border-itu-cyan/20" 
                      : "text-itu-cyan/50 hover:text-itu-cyan hover:bg-itu-cyan/5",
                    isSidebarCollapsed && "justify-center"
                  )}
                >
                  <Icon size={20} className={cn("transition-transform group-hover:scale-110", isActive && "drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]")} />
                  {!isSidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-itu-cyan/10">
          <button
            onClick={onLogout}
            className={cn(
              "flex items-center w-full gap-4 px-3 py-3 text-red-400 rounded-lg transition-all hover:bg-red-500/10",
              isSidebarCollapsed && "justify-center"
            )}
          >
            <LogOut size={20} />
            {!isSidebarCollapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>

        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute flex items-center justify-center w-6 h-6 border rounded-full -right-3 top-20 bg-itu-card border-itu-cyan/20 text-itu-cyan hover:bg-itu-cyan hover:text-itu-bg transition-colors"
        >
          {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </motion.aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between h-16 px-8 border-b border-itu-cyan/10 bg-itu-card/30 backdrop-blur-md">
          <div className="flex items-center flex-1 max-w-xl">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40 group-focus-within:text-itu-cyan transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search courses, files, students... (Ctrl+K)"
                className="w-full h-10 pl-10 pr-4 text-sm bg-itu-bg/50 border border-itu-cyan/20 rounded-lg focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all placeholder:text-itu-cyan/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-itu-cyan/60 hover:text-itu-cyan transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-itu-cyan rounded-full shadow-[0_0_8px_rgba(0,255,255,0.8)]" />
            </button>
            
            <div className="flex items-center gap-3 pl-6 border-l border-itu-cyan/10">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-itu-cyan-light">{user.name}</p>
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">{user.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-itu-cyan/30 p-0.5 overflow-hidden">
                <img 
                  src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
                  alt="Avatar" 
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="px-8 py-3 border-t border-itu-cyan/10 bg-itu-card/20 text-[10px] text-itu-cyan/30 flex justify-between items-center">
          <div className="flex gap-4">
            <span>ITU PORTAL v2.0.1-stable</span>
            <span className="text-itu-cyan/10">|</span>
            <span>SECURE_SESSION: ACTIVE</span>
          </div>
          <div className="font-mono">
            $ <span className="animate-pulse">_</span> system_ready: OK
          </div>
        </footer>
      </div>
    </div>
  );
};
