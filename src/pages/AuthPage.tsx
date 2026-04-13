import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Mail, Lock, ChevronRight, UserPlus, ArrowLeft, Zap, AlertCircle } from 'lucide-react';
import { Button } from '../components/UI/Button';
import { UserRole } from '../types';
import { cn } from '../lib/utils';
import { connectMetaMask } from '../lib/web3';

interface AuthProps {
  onLogin: (role: UserRole) => void;
  hideApplicant?: boolean;
}

export const AuthPage: React.FC<AuthProps> = ({ onLogin, hideApplicant }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>('Student');
  const [error, setError] = useState<string | null>(null);

  const roles: UserRole[] = [
    'Applicant', 'Student', 'Teacher', 'AcademicDept', 'AQAD', 
    'ResourceDept', 'Accountant', 'DeputyDirector', 'Admin', 'ITOps'
  ].filter(r => hideApplicant ? r !== 'Applicant' : true) as UserRole[];

  const handleMetaMaskLogin = async () => {
    try {
      setError(null);
      await connectMetaMask();
      onLogin(role);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-itu-cyan/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-itu-blue/5 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-itu-cyan text-itu-bg mb-4 shadow-[0_0_20px_rgba(0,255,255,0.4)]">
            <Terminal size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter text-itu-cyan">ITU PORTAL</h1>
          <p className="text-itu-cyan/40 text-sm mt-2 uppercase tracking-widest">Secure Access Terminal</p>
        </div>

        <div className="glass-card p-8 border-itu-cyan/30 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          <div className="flex gap-4 mb-8 border-b border-itu-cyan/10 pb-4">
            <button 
              onClick={() => setIsLogin(true)}
              className={cn(
                "text-sm font-bold transition-colors",
                isLogin ? "text-itu-cyan" : "text-itu-cyan/30 hover:text-itu-cyan/60"
              )}
            >
              SIGN IN
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={cn(
                "text-sm font-bold transition-colors",
                !isLogin ? "text-itu-cyan" : "text-itu-cyan/30 hover:text-itu-cyan/60"
              )}
            >
              CREATE ACCOUNT
            </button>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(role); }}>
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">First Name</label>
                  <input 
                    type="text" 
                    placeholder="Имя"
                    className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Last Name</label>
                  <input 
                    type="text" 
                    placeholder="Фамилия"
                    className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                <input 
                  type="email" 
                  placeholder="dev@itu.edu"
                  className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Sign in as</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all appearance-none text-itu-cyan-light"
              >
                {roles.map(r => (
                  <option key={r} value={r} className="bg-itu-card">{r}</option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <Button glow className="w-full py-4 text-lg font-bold tracking-widest group">
                {isLogin ? 'INITIALIZE SESSION' : 'REGISTER ENTITY'}
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>

              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-itu-cyan/10"></div>
                </div>
                <span className="relative px-4 bg-itu-card text-[8px] text-itu-cyan/20 uppercase tracking-[0.2em]">OR</span>
              </div>

              <Button 
                variant="outline" 
                type="button"
                onClick={handleMetaMaskLogin}
                className="w-full py-4 text-xs font-bold tracking-widest gap-2 border-itu-cyan/20 hover:border-itu-cyan/50"
              >
                <Zap size={16} className="text-itu-cyan" />
                CONNECT VIA METAMASK
              </Button>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-[10px] text-rose-400">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            {isLogin && (
              <div className="text-center">
                <button className="text-[10px] text-itu-cyan/40 hover:text-itu-cyan uppercase tracking-widest transition-colors">
                  Forgot Access Credentials?
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[10px] text-itu-cyan/20 font-mono">
            $ connection_secure: true | encryption: aes-256-gcm
          </p>
        </div>
      </motion.div>
    </div>
  );
};
