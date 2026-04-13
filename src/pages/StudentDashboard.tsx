import React from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  CheckCircle2, 
  Clock, 
  FileText, 
  PlayCircle, 
  MessageSquare, 
  ArrowUpRight,
  TrendingUp,
  Users,
  BookOpen,
  Award
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';

const studyData = [
  { name: 'Mon', hours: 4 },
  { name: 'Tue', hours: 6 },
  { name: 'Wed', hours: 3 },
  { name: 'Thu', hours: 8 },
  { name: 'Fri', hours: 5 },
  { name: 'Sat', hours: 2 },
  { name: 'Sun', hours: 4 },
];

const gradeData = [
  { name: 'Completed', value: 75 },
  { name: 'Pending', value: 25 },
];

const COLORS = ['#00FFFF', '#1A1F2E'];

export const StudentDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-itu-cyan">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-itu-cyan/10 text-itu-cyan">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-itu-cyan/50 uppercase">Watch Time</p>
              <h4 className="text-2xl font-bold">124h</h4>
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-itu-blue">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-itu-blue/10 text-itu-blue">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-xs text-itu-cyan/50 uppercase">Completed</p>
              <h4 className="text-2xl font-bold">12 Courses</h4>
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-purple-500">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-xs text-itu-cyan/50 uppercase">GPA</p>
              <h4 className="text-2xl font-bold">3.8</h4>
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-500">
              <Award size={24} />
            </div>
            <div>
              <p className="text-xs text-itu-cyan/50 uppercase">Certificates</p>
              <h4 className="text-2xl font-bold">5</h4>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Learning Path */}
        <div className="lg:col-span-2 space-y-8">
          <Card 
            title="Study Statistics" 
            subtitle="Your learning activity over the last 7 days"
            headerAction={<Button variant="ghost" size="sm">View Detailed <ArrowUpRight size={14} className="ml-1" /></Button>}
          >
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={studyData}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00FFFF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00FFFF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A1F2E" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#00FFFF" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <YAxis 
                    stroke="#00FFFF" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF', borderRadius: '8px' }}
                    itemStyle={{ color: '#00FFFF' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#00FFFF" 
                    fillOpacity={1} 
                    fill="url(#colorHours)" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Current Courses" subtitle="Continue where you left off">
            <div className="space-y-4 mt-4">
              {[
                { title: 'Advanced React Patterns', progress: 75, instructor: 'Dr. Sarah Chen' },
                { title: 'Cybersecurity Fundamentals', progress: 40, instructor: 'Prof. Alex Rivera' },
                { title: 'Cloud Architecture (AWS)', progress: 90, instructor: 'Ing. Michael Scott' },
              ].map((course, i) => (
                <div key={i} className="p-4 rounded-lg bg-itu-bg/40 border border-itu-cyan/10 hover:border-itu-cyan/30 transition-all group">
                  <div className="flex justify-between items-center mb-2">
                    <h5 className="font-bold text-itu-cyan-light group-hover:text-itu-cyan transition-colors">{course.title}</h5>
                    <span className="text-xs text-itu-cyan/40">{course.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-itu-bg rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      className="h-full bg-itu-cyan shadow-[0_0_8px_rgba(0,255,255,0.5)]"
                    />
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <p className="text-[10px] text-itu-cyan/30 uppercase tracking-tighter">Instructor: {course.instructor}</p>
                    <Button variant="outline" size="sm" className="h-7 text-[10px]">Resume</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <Card title="AI Learning Coach" subtitle="Ask anything about your curriculum">
            <div className="flex flex-col h-[400px]">
              <div className="flex-1 space-y-4 overflow-y-auto pr-2 mb-4 custom-scrollbar">
                <div className="p-3 rounded-lg bg-itu-bg/60 border border-itu-cyan/5 text-xs text-itu-cyan/80">
                  Hello! I'm your ITU AI Coach. How can I help you with your "Advanced React Patterns" course today?
                </div>
                <div className="p-3 rounded-lg bg-itu-cyan/10 border border-itu-cyan/20 text-xs text-itu-cyan-light ml-4">
                  Can you explain Higher Order Components vs Hooks?
                </div>
                <div className="p-3 rounded-lg bg-itu-bg/60 border border-itu-cyan/5 text-xs text-itu-cyan/80">
                  Great question! HOCs are a pattern where a function takes a component and returns a new component. Hooks, introduced in React 16.8, allow you to use state and other React features without writing a class...
                </div>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type your question..."
                  className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-itu-cyan transition-all"
                />
                <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2 p-1">
                  <ArrowUpRight size={14} />
                </Button>
              </div>
            </div>
          </Card>

          <Card title="Academic Progress">
            <div className="h-[200px] w-full mt-4 flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gradeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {gradeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-itu-cyan">75%</span>
                <span className="text-[10px] text-itu-cyan/40 uppercase">Overall</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-itu-cyan/60">Credits Earned</span>
                <span className="text-itu-cyan-light">45 / 60</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-itu-cyan/60">Next Assessment</span>
                <span className="text-itu-cyan-light">Oct 15, 2023</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
