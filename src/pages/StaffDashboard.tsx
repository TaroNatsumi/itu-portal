import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Wallet, 
  Settings, 
  Terminal, 
  TrendingUp, 
  ClipboardCheck,
  AlertCircle,
  Database,
  Activity,
  Lock,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowUpRight,
  Video,
  Calendar as CalendarIcon,
  Plus,
  Search,
  Filter,
  Download,
  MoreVertical,
  Eye,
  Trash2,
  FileText,
  UserPlus,
  BarChart3,
  PieChart as PieChartIcon,
  RefreshCw,
  Zap,
  ShieldAlert,
  History,
  ShieldCheck as ShieldCheckIcon
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Modal } from '../components/UI/Modal';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

interface StaffDashboardProps {
  role: UserRole;
}

const mockData = [
  { name: 'Jan', value: 400, quality: 85, finance: 300 },
  { name: 'Feb', value: 300, quality: 88, finance: 450 },
  { name: 'Mar', value: 600, quality: 82, finance: 500 },
  { name: 'Apr', value: 800, quality: 90, finance: 700 },
  { name: 'May', value: 500, quality: 92, finance: 600 },
  { name: 'Jun', value: 900, quality: 95, finance: 850 },
];

export const StaffDashboard: React.FC<StaffDashboardProps> = ({ role }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  const openModal = (title: string) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  const renderRoleSpecificContent = () => {
    switch (role) {
      case 'AcademicDept':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-itu-cyan/5 border-itu-cyan/20">
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Active Groups</p>
                <h4 className="text-3xl font-bold text-itu-cyan mt-1">42</h4>
                <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1">
                  <TrendingUp size={10} /> +4 this week
                </p>
              </Card>
              <Card>
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Attendance</p>
                <h4 className="text-3xl font-bold text-emerald-400 mt-1">94.2%</h4>
                <div className="w-full h-1 bg-itu-bg rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-emerald-400 w-[94.2%]" />
                </div>
              </Card>
              <Card>
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Exam Eligibility</p>
                <h4 className="text-3xl font-bold text-amber-400 mt-1">78%</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">22% blocked by debt</p>
              </Card>
              <Card>
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">New Admissions</p>
                <h4 className="text-3xl font-bold text-itu-blue mt-1">156</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Pending final review</p>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2" title="Schedule Editor" subtitle="aSc Timetables Integration Active">
                <div className="flex gap-2 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/30" size={14} />
                    <input type="text" placeholder="Search groups or rooms..." className="w-full bg-itu-bg border border-itu-cyan/10 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-itu-cyan/50" />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2"><Filter size={14} /> Filter</Button>
                  <Button size="sm" className="gap-2" onClick={() => openModal('Assign Group')}>
                    <Plus size={14} /> Assign Group
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="text-itu-cyan/40 uppercase tracking-widest border-b border-itu-cyan/10">
                      <tr>
                        <th className="pb-4 font-medium">Group ID</th>
                        <th className="pb-4 font-medium">Course</th>
                        <th className="pb-4 font-medium">Instructor</th>
                        <th className="pb-4 font-medium">Room</th>
                        <th className="pb-4 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="text-itu-cyan-light">
                      {[
                        { id: 'CS-2023-A', course: 'Algorithms', instructor: 'Dr. Smith', room: 'Lab 402' },
                        { id: 'CS-2023-B', course: 'Database Sys', instructor: 'Prof. Jones', room: 'Hall B' },
                        { id: 'IT-2024-C', course: 'Networking', instructor: 'Eng. Brown', room: 'Remote' },
                      ].map((row, i) => (
                        <tr key={i} className="border-b border-itu-cyan/5 hover:bg-itu-cyan/5 transition-colors group">
                          <td className="py-4 font-mono font-bold">{row.id}</td>
                          <td className="py-4">{row.course}</td>
                          <td className="py-4">{row.instructor}</td>
                          <td className="py-4">{row.room}</td>
                          <td className="py-4 text-right">
                            <Button variant="ghost" size="sm" className="h-7 text-[10px]">Edit</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
              <Card title="Admissions Control">
                <div className="space-y-4 mt-4">
                  {[
                    { name: 'John Doe', debt: '$0', status: 'Eligible' },
                    { name: 'Jane Smith', debt: '$2,500', status: 'Blocked' },
                    { name: 'Bob Wilson', debt: '$1,200', status: 'Pending' },
                  ].map((student, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-itu-bg/40 border border-itu-cyan/5">
                      <div>
                        <p className="text-xs font-bold text-itu-cyan-light">{student.name}</p>
                        <p className="text-[10px] text-itu-cyan/40">Debt: {student.debt}</p>
                      </div>
                      <Button 
                        variant={student.status === 'Eligible' ? 'outline' : 'ghost'} 
                        size="sm" 
                        className={cn(
                          "text-[10px] h-7",
                          student.status === 'Eligible' ? "text-emerald-400 border-emerald-400/20" : "text-itu-cyan/40"
                        )}
                      >
                        {student.status === 'Eligible' ? 'Unlock' : 'Wait'}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        );
      case 'AQAD':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card title="Audit Score" subtitle="Institutional quality index">
                <h4 className="text-3xl font-bold text-itu-cyan">92/100</h4>
                <p className="text-[10px] text-emerald-400 mt-2">+2.4 from last audit</p>
              </Card>
              <Card title="Pending Approvals" subtitle="Course materials in queue">
                <h4 className="text-3xl font-bold text-amber-400">14</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Avg. review time: 4.2 days</p>
              </Card>
              <Card title="Active Complaints" subtitle="Student/Staff feedback">
                <h4 className="text-3xl font-bold text-rose-400">3</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">All assigned to investigators</p>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card title="Course Approval Queue" subtitle="Review and approve new curriculum content">
                <div className="space-y-4 mt-4">
                  {[
                    { course: 'Machine Learning v2', instructor: 'Sarah Chen', date: '2023-10-01', risk: 'Low' },
                    { course: 'DevOps Lifecycle', instructor: 'Alex Rivera', date: '2023-10-03', risk: 'Medium' },
                    { course: 'Ethical Hacking', instructor: 'James Bond', date: '2023-10-05', risk: 'High' },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-lg bg-itu-bg/40 border border-itu-cyan/10 flex flex-col gap-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-bold text-itu-cyan-light uppercase">{item.course}</p>
                          <p className="text-[10px] text-itu-cyan/40">Instructor: {item.instructor}</p>
                        </div>
                        <span className={cn(
                          "text-[8px] px-2 py-0.5 rounded font-bold uppercase",
                          item.risk === 'Low' ? "bg-emerald-500/10 text-emerald-400" :
                          item.risk === 'Medium' ? "bg-amber-500/10 text-amber-400" :
                          "bg-rose-500/10 text-rose-400"
                        )}>
                          {item.risk} Risk
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 text-[10px] text-rose-400 border-rose-400/20" onClick={() => openModal('Reject Course')}>Reject</Button>
                        <Button variant="outline" size="sm" className="flex-1 text-[10px]" onClick={() => openModal('Audit Details')}>Audit</Button>
                        <Button size="sm" className="flex-1 text-[10px]">Approve</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card title="Complaints & Feedback" subtitle="Recent submissions from the portal">
                <div className="space-y-4 mt-4">
                  {[
                    { user: 'Student #122', type: 'Technical', text: 'LMS video player buffering issues in Lab 402', date: '1h ago' },
                    { user: 'Instructor #04', type: 'Resource', text: 'Request for additional GPU credits for ML course', date: '3h ago' },
                  ].map((complaint, i) => (
                    <div key={i} className="p-4 rounded-lg bg-itu-bg/40 border border-itu-cyan/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-itu-cyan uppercase tracking-widest">{complaint.type}</span>
                        <span className="text-[10px] text-itu-cyan/30">{complaint.date}</span>
                      </div>
                      <p className="text-xs text-itu-cyan-light mb-3 italic">"{complaint.text}"</p>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-itu-cyan/40">From: {complaint.user}</span>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px]" onClick={() => openModal('Resolve Complaint')}>Resolve</Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full gap-2 mt-4">
                    <Download size={14} /> Generate Quality Report
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        );
      case 'Accountant':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-emerald-500/5 border-emerald-500/20">
                <p className="text-[10px] text-emerald-400 uppercase tracking-widest">Total Revenue</p>
                <h4 className="text-2xl font-bold text-emerald-400 mt-1">$1.24M</h4>
                <p className="text-[10px] text-emerald-400/60 mt-2">+15% vs Q3</p>
              </Card>
              <Card className="bg-rose-500/5 border-rose-500/20">
                <p className="text-[10px] text-rose-400 uppercase tracking-widest">Outstanding Debt</p>
                <h4 className="text-2xl font-bold text-rose-400 mt-1">$45.2K</h4>
                <p className="text-[10px] text-rose-400/60 mt-2">124 students overdue</p>
              </Card>
              <Card>
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Pending Payouts</p>
                <h4 className="text-2xl font-bold text-itu-cyan-light mt-1">$12.8K</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">8 instructors</p>
              </Card>
              <Card>
                <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Audit Status</p>
                <h4 className="text-2xl font-bold text-emerald-400 mt-1">CLEAN</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Last sync: 10m ago</p>
              </Card>
            </div>

            <Card title="Payment Ledger (1C ERP Integration)" subtitle="Real-time transaction monitoring">
              <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/30" size={14} />
                  <input type="text" placeholder="Search by Student ID or Transaction..." className="w-full bg-itu-bg border border-itu-cyan/10 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-itu-cyan/50" />
                </div>
                <Button variant="outline" size="sm" className="gap-2"><Download size={14} /> Export CSV</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-itu-cyan/40 uppercase tracking-widest border-b border-itu-cyan/10">
                    <tr>
                      <th className="pb-4 font-medium">Transaction ID</th>
                      <th className="pb-4 font-medium">Student</th>
                      <th className="pb-4 font-medium">Amount</th>
                      <th className="pb-4 font-medium">Method</th>
                      <th className="pb-4 font-medium">Status</th>
                      <th className="pb-4 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-itu-cyan-light">
                    {[
                      { id: 'TX-9921', student: 'John Doe', amount: '$2,500', method: 'Visa', status: 'Success' },
                      { id: 'TX-9922', student: 'Jane Smith', amount: '$1,200', method: 'Bank Transfer', status: 'Pending' },
                      { id: 'TX-9923', student: 'Bob Wilson', amount: '$2,500', method: 'Mastercard', status: 'Failed' },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-itu-cyan/5 hover:bg-itu-cyan/5 transition-colors">
                        <td className="py-4 font-mono">{row.id}</td>
                        <td className="py-4">{row.student}</td>
                        <td className="py-4 font-bold">{row.amount}</td>
                        <td className="py-4 text-itu-cyan/40">{row.method}</td>
                        <td className="py-4">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                            row.status === 'Success' ? "bg-emerald-500/10 text-emerald-400" :
                            row.status === 'Pending' ? "bg-amber-500/10 text-amber-400" :
                            "bg-rose-500/10 text-rose-400"
                          )}>
                            {row.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <Button variant="ghost" size="sm" className="h-7 text-[10px]">Details</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        );
      case 'ITOps':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-emerald-500/5 border-emerald-500/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-emerald-400 uppercase tracking-widest">Uptime</p>
                    <h4 className="text-2xl font-bold text-emerald-400 mt-1">99.99%</h4>
                  </div>
                  <Activity className="text-emerald-400" size={18} />
                </div>
              </Card>
              <Card className="bg-rose-500/5 border-rose-500/20">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-rose-400 uppercase tracking-widest">Active Alerts</p>
                    <h4 className="text-2xl font-bold text-rose-400 mt-1">2</h4>
                  </div>
                  <ShieldAlert className="text-rose-400" size={18} />
                </div>
              </Card>
              <Card>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Avg Latency</p>
                    <h4 className="text-2xl font-bold text-itu-cyan-light mt-1">18ms</h4>
                  </div>
                  <Zap className="text-itu-cyan" size={18} />
                </div>
              </Card>
              <Card>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Last Deploy</p>
                    <h4 className="text-2xl font-bold text-itu-cyan-light mt-1">2h ago</h4>
                  </div>
                  <History className="text-itu-cyan/40" size={18} />
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2" title="System Monitoring Alerts" subtitle="Real-time infrastructure logs">
                <div className="space-y-3 mt-4">
                  {[
                    { level: 'CRITICAL', msg: 'DB_REPLICATION_LAG: Node 2 is 120s behind', time: '14:22:10', color: 'text-rose-400' },
                    { level: 'WARNING', msg: 'HIGH_CPU_USAGE: Auth Service at 85%', time: '14:25:05', color: 'text-amber-400' },
                    { level: 'INFO', msg: 'BACKUP_COMPLETED: Daily snapshot successful', time: '14:30:00', color: 'text-emerald-400' },
                    { level: 'INFO', msg: 'NEW_RELEASE: v2.0.1-stable deployed', time: '14:35:12', color: 'text-itu-cyan' },
                  ].map((log, i) => (
                    <div key={i} className="font-mono text-[10px] p-3 rounded bg-itu-bg/40 border border-itu-cyan/5 flex gap-4">
                      <span className="text-itu-cyan/30">[{log.time}]</span>
                      <span className={cn("font-bold min-w-[70px]", log.color)}>{log.level}</span>
                      <span className="text-itu-cyan/70">{log.msg}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <Button className="flex-1 gap-2" onClick={() => openModal('Trigger Release')}>
                    <Terminal size={14} /> Trigger Release
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2" onClick={() => openModal('Access Management')}>
                    <Lock size={14} /> Access Control
                  </Button>
                </div>
              </Card>
              <Card title="Resource Usage">
                <div className="h-[250px] w-full mt-4 flex items-center justify-center relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Compute', value: 45 },
                          { name: 'Storage', value: 25 },
                          { name: 'Network', value: 30 },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#00FFFF" />
                        <Cell fill="#1E90FF" />
                        <Cell fill="#B0C4DE" />
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-bold text-itu-cyan">62%</span>
                    <span className="text-[8px] text-itu-cyan/40 uppercase">Load</span>
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-itu-cyan/40">CPU Cluster</span>
                    <span className="text-itu-cyan">45%</span>
                  </div>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-itu-cyan/40">Memory Pool</span>
                    <span className="text-itu-cyan">62%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );
      case 'DeputyDirector':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card title="Academic Quality" subtitle="Student satisfaction index">
                <h4 className="text-3xl font-bold text-itu-cyan">4.8/5.0</h4>
                <p className="text-[10px] text-emerald-400 mt-2">+0.2 from last semester</p>
              </Card>
              <Card title="Financial Health" subtitle="Revenue vs Operating Costs">
                <h4 className="text-3xl font-bold text-emerald-400">EXCELLENT</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Operating margin: 32%</p>
              </Card>
              <Card title="Growth Trend" subtitle="New student enrollment">
                <h4 className="text-3xl font-bold text-itu-blue">+24%</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Projected: +18%</p>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card title="Institutional KPI Dashboard" subtitle="Academic, Quality, and Financial trends">
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1A1F2E" vertical={false} />
                      <XAxis dataKey="name" stroke="#00FFFF" fontSize={10} />
                      <YAxis stroke="#00FFFF" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF' }} />
                      <Line type="monotone" dataKey="value" stroke="#00FFFF" strokeWidth={3} name="Enrollment" />
                      <Line type="monotone" dataKey="quality" stroke="#1E90FF" strokeWidth={2} name="Quality" />
                      <Line type="monotone" dataKey="finance" stroke="#B0C4DE" strokeWidth={2} name="Finance" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
              <Card title="Strategic Forecast" subtitle="Projected enrollment for next 6 months">
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockData}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1E90FF" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#1E90FF" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#00FFFF" fontSize={10} />
                      <YAxis stroke="#00FFFF" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF' }} />
                      <Area type="monotone" dataKey="value" stroke="#1E90FF" fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <Button variant="outline" className="w-full mt-4 gap-2">
                  <FileText size={14} /> Download Strategic Report
                </Button>
              </Card>
            </div>
          </div>
        );
      case 'Admin':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card title="Total Users" subtitle="Across all system roles">
                <h4 className="text-3xl font-bold text-itu-cyan">1,245</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">12 new today</p>
              </Card>
              <Card title="System Load" subtitle="Current server utilization">
                <h4 className="text-3xl font-bold text-amber-400">42%</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Node cluster: Healthy</p>
              </Card>
              <Card title="Security Events" subtitle="Last 24 hours">
                <h4 className="text-3xl font-bold text-emerald-400">0</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">All threats mitigated</p>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card title="Roles & Permissions" subtitle="Manage system access levels">
                <div className="space-y-4 mt-4">
                  {[
                    { role: 'Admin', users: 3, access: 'Full' },
                    { role: 'Teacher', users: 45, access: 'Restricted' },
                    { role: 'Student', users: 850, access: 'Portal Only' },
                    { role: 'Applicant', users: 347, access: 'Limited' },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-itu-bg/40 border border-itu-cyan/10">
                      <div>
                        <p className="text-xs font-bold text-itu-cyan-light">{p.role}</p>
                        <p className="text-[10px] text-itu-cyan/40">{p.users} Active Users</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] text-itu-cyan/60 uppercase">{p.access}</span>
                        <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={() => openModal(`Edit ${p.role} Permissions`)}>Edit</Button>
                      </div>
                    </div>
                  ))}
                  <Button className="w-full gap-2 mt-4">
                    <UserPlus size={14} /> Create New Role
                  </Button>
                </div>
              </Card>
              <Card title="System Logs & Integrations" subtitle="Real-time audit trail">
                <div className="font-mono text-[10px] space-y-2 mt-4 h-[200px] overflow-y-auto custom-scrollbar">
                  <p className="text-itu-cyan/40">[2023-10-05 14:22:10] USER_AUTH_SUCCESS: admin_rivera from 192.168.1.45</p>
                  <p className="text-itu-cyan/40">[2023-10-05 14:25:05] ROLE_CHANGE: user_122 changed to Student</p>
                  <p className="text-rose-400/60">[2023-10-05 14:30:00] INTEGRATION_ERROR: 1C_API_TIMEOUT</p>
                  <p className="text-itu-cyan/40">[2023-10-05 14:35:12] SYSTEM_CONFIG_UPDATE: SMTP_SETTINGS changed</p>
                  <p className="text-itu-cyan/40">[2023-10-05 14:40:00] BACKUP_START: Full system snapshot</p>
                </div>
                <div className="mt-6 space-y-4">
                  <h5 className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Active Integrations</h5>
                  <div className="flex gap-2">
                    <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan border border-itu-cyan/20 flex items-center gap-2 text-[10px]">
                      <Video size={12} /> Teams
                    </div>
                    <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan border border-itu-cyan/20 flex items-center gap-2 text-[10px]">
                      <Database size={12} /> 1C Finance
                    </div>
                    <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan border border-itu-cyan/20 flex items-center gap-2 text-[10px]">
                      <CalendarIcon size={12} /> aSc
                    </div>
                  </div>
                  <Button variant="outline" className="w-full gap-2" onClick={() => openModal('Integration Settings')}>
                    <Settings size={14} /> Manage Integrations
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        );
      case 'ResourceDept':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card title="Total Instructors" subtitle="Full-time and Adjunct">
                <h4 className="text-3xl font-bold text-itu-cyan">48</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">3 new applications pending</p>
              </Card>
              <Card title="Average Workload" subtitle="Hours per week">
                <h4 className="text-3xl font-bold text-itu-blue">18.5h</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Capacity: 24h/week</p>
              </Card>
              <Card title="Resource Utilization" subtitle="Classrooms and Labs">
                <h4 className="text-3xl font-bold text-emerald-400">82%</h4>
                <p className="text-[10px] text-itu-cyan/40 mt-2">Peak hours: 10AM - 2PM</p>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card title="Instructor Workload" subtitle="Hours assigned vs capacity by department">
                <div className="h-[300px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#1A1F2E" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" stroke="#00FFFF" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF' }} />
                      <Bar dataKey="value" fill="#1E90FF" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
              <Card title="Teacher Registration & Assignment">
                <form className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Full Name</label>
                    <input type="text" placeholder="e.g. Dr. Emily Watson" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Specialization</label>
                      <input type="text" placeholder="e.g. Data Science" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Department</label>
                      <select className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all appearance-none text-itu-cyan-light">
                        <option>Computer Science</option>
                        <option>Information Technology</option>
                        <option>Business Analytics</option>
                      </select>
                    </div>
                  </div>
                  <Button className="w-full gap-2 py-4 mt-2">
                    <UserPlus size={18} /> Register Instructor
                  </Button>
                </form>
                <div className="mt-8">
                  <h5 className="text-[10px] text-itu-cyan/40 uppercase tracking-widest mb-4">Recent Assignments</h5>
                  <div className="space-y-2">
                    {[
                      { name: 'Dr. Smith', course: 'Algorithms', status: 'Confirmed' },
                      { name: 'Prof. Jones', course: 'Database Sys', status: 'Pending' },
                    ].map((a, i) => (
                      <div key={i} className="flex justify-between items-center p-3 rounded bg-itu-bg/40 border border-itu-cyan/5 text-xs">
                        <span className="text-itu-cyan-light font-bold">{a.name}</span>
                        <span className="text-itu-cyan/40">{a.course}</span>
                        <span className={cn("text-[10px] font-bold", a.status === 'Confirmed' ? "text-emerald-400" : "text-amber-400")}>{a.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">{role} Terminal</h2>
          <p className="text-sm text-itu-cyan/40">System Status: <span className="text-emerald-400">OPERATIONAL</span></p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="gap-2" onClick={() => openModal('Export Report')}>
            <Download size={14} /> Export Report
          </Button>
          <Button size="sm" className="gap-2">
            <RefreshCw size={14} /> Refresh Data
          </Button>
        </div>
      </div>
      {renderRoleSpecificContent()}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalTitle}>
        <div className="space-y-6">
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-itu-cyan/10 flex items-center justify-center text-itu-cyan mx-auto">
              <Terminal size={32} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-itu-cyan-light uppercase tracking-widest">Module Initialized</h4>
              <p className="text-xs text-itu-cyan/40 mt-2">
                The {modalTitle} interface has been activated. Please confirm your administrative action.
              </p>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button glow className="flex-1">Confirm Action</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
