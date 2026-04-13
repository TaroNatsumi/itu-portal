import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Lock, 
  Shield, 
  Bell, 
  Moon, 
  Monitor, 
  Camera,
  CheckCircle2,
  Clock,
  Award,
  BookOpen
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { cn } from '../lib/utils';
import { User as UserType } from '../types';

interface ProfilePageProps {
  user: UserType;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    currentPassword: '',
    newPassword: '',
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">User Profile</h2>
          <p className="text-sm text-itu-cyan/40">Manage your personal information and system preferences</p>
        </div>
        <Button variant={isEditing ? 'outline' : 'primary'} onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Stats */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="text-center py-10">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-itu-cyan/30 p-1 shadow-[0_0_30px_rgba(0,255,255,0.1)]">
                <img 
                  src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button className="absolute bottom-1 right-1 w-8 h-8 bg-itu-cyan text-itu-bg rounded-full flex items-center justify-center border-2 border-itu-card hover:scale-110 transition-transform">
                <Camera size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-itu-cyan-light">{user.name}</h3>
            <p className="text-xs text-itu-cyan/40 uppercase tracking-widest mt-1">{user.role}</p>
            
            <div className="mt-8 flex justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-itu-cyan/10 border border-itu-cyan/20 text-[10px] font-bold text-itu-cyan uppercase">Level 12</span>
              <span className="px-3 py-1 rounded-full bg-itu-blue/10 border border-itu-blue/20 text-[10px] font-bold text-itu-blue uppercase">Pro Member</span>
            </div>
          </Card>

          <Card title="Learning Stats">
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5 text-center">
                <div className="text-itu-cyan mb-2 flex justify-center"><BookOpen size={20} /></div>
                <p className="text-lg font-bold text-itu-cyan-light">12</p>
                <p className="text-[8px] text-itu-cyan/40 uppercase">Courses</p>
              </div>
              <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5 text-center">
                <div className="text-itu-blue mb-2 flex justify-center"><Clock size={20} /></div>
                <p className="text-lg font-bold text-itu-cyan-light">124h</p>
                <p className="text-[8px] text-itu-cyan/40 uppercase">Hours</p>
              </div>
              <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5 text-center">
                <div className="text-purple-500 mb-2 flex justify-center"><Award size={20} /></div>
                <p className="text-lg font-bold text-itu-cyan-light">5</p>
                <p className="text-[8px] text-itu-cyan/40 uppercase">Certs</p>
              </div>
              <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5 text-center">
                <div className="text-emerald-500 mb-2 flex justify-center"><CheckCircle2 size={20} /></div>
                <p className="text-lg font-bold text-itu-cyan-light">92%</p>
                <p className="text-[8px] text-itu-cyan/40 uppercase">Attendance</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Forms & Settings */}
        <div className="lg:col-span-2 space-y-8">
          <Card title="Personal Information" subtitle="Update your profile details and contact info">
            <form className="space-y-6 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                    <input 
                      type="text" 
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan disabled:opacity-50 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                    <input 
                      type="email" 
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan disabled:opacity-50 transition-all"
                    />
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="space-y-6 pt-6 border-t border-itu-cyan/10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Current Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                        <input type="password" placeholder="••••••••" className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">New Password</label>
                      <div className="relative">
                        <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                        <input type="password" placeholder="••••••••" className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                      </div>
                    </div>
                  </div>
                  <Button glow className="w-full md:w-auto px-8">Save Changes</Button>
                </div>
              )}
            </form>
          </Card>

          <Card title="System Preferences" subtitle="Customize your portal experience">
            <div className="space-y-6 mt-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan"><Moon size={20} /></div>
                  <div>
                    <p className="text-xs font-bold text-itu-cyan-light">Dark Mode</p>
                    <p className="text-[10px] text-itu-cyan/40">Always active for developer focus</p>
                  </div>
                </div>
                <div className="w-10 h-5 bg-itu-cyan rounded-full relative p-1 cursor-not-allowed">
                  <div className="w-3 h-3 bg-itu-bg rounded-full absolute right-1" />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded bg-itu-blue/10 text-itu-blue"><Bell size={20} /></div>
                  <div>
                    <p className="text-xs font-bold text-itu-cyan-light">Push Notifications</p>
                    <p className="text-[10px] text-itu-cyan/40">Alerts for grades, schedule, and finances</p>
                  </div>
                </div>
                <div className="w-10 h-5 bg-itu-cyan rounded-full relative p-1 cursor-pointer">
                  <div className="w-3 h-3 bg-itu-bg rounded-full absolute right-1" />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/5">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded bg-purple-500/10 text-purple-500"><Monitor size={20} /></div>
                  <div>
                    <p className="text-xs font-bold text-itu-cyan-light">Terminal Aesthetic</p>
                    <p className="text-[10px] text-itu-cyan/40">Show subtle circuit patterns in background</p>
                  </div>
                </div>
                <div className="w-10 h-5 bg-itu-cyan rounded-full relative p-1 cursor-pointer">
                  <div className="w-3 h-3 bg-itu-bg rounded-full absolute right-1" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
