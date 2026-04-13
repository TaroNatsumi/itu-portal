import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Award, 
  TrendingUp, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle,
  ArrowUpRight
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { cn } from '../lib/utils';

const gradesData = [
  { subject: 'Advanced React Patterns', score: 92, max: 100, status: 'Excellent', date: '2023-09-15' },
  { subject: 'Cybersecurity Fundamentals', score: 85, max: 100, status: 'Good', date: '2023-09-20' },
  { subject: 'Cloud Architecture (AWS)', score: 95, max: 100, status: 'Excellent', date: '2023-09-25' },
  { subject: 'Database Systems & SQL', score: 78, max: 100, status: 'Average', date: '2023-10-01' },
  { subject: 'Algorithms & Data Structures', score: 88, max: 100, status: 'Good', date: '2023-10-05' },
];

const historyData = [
  { month: 'Jan', gpa: 3.2 },
  { month: 'Feb', gpa: 3.4 },
  { month: 'Mar', gpa: 3.5 },
  { month: 'Apr', gpa: 3.3 },
  { month: 'May', gpa: 3.7 },
  { month: 'Jun', gpa: 3.8 },
];

export const GradesPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">Academic Transcript</h2>
          <p className="text-sm text-itu-cyan/40">Detailed overview of your performance and grades</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <TrendingUp size={14} /> Download PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* GPA Card */}
        <Card className="lg:col-span-1 flex flex-col items-center justify-center py-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-itu-cyan to-itu-blue" />
          <div className="w-24 h-24 rounded-full border-4 border-itu-cyan/20 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(0,255,255,0.1)]">
            <div className="text-4xl font-bold text-itu-cyan">3.8</div>
          </div>
          <h3 className="text-xl font-bold text-itu-cyan-light">Current GPA</h3>
          <p className="text-xs text-itu-cyan/40 mt-1 uppercase tracking-widest">Academic Standing: Excellent</p>
          
          <div className="grid grid-cols-2 gap-8 w-full mt-8 pt-8 border-t border-itu-cyan/10">
            <div>
              <p className="text-lg font-bold text-itu-cyan-light">45</p>
              <p className="text-[10px] text-itu-cyan/40 uppercase">Credits</p>
            </div>
            <div>
              <p className="text-lg font-bold text-itu-cyan-light">12</p>
              <p className="text-[10px] text-itu-cyan/40 uppercase">Courses</p>
            </div>
          </div>
        </Card>

        {/* Historical Chart */}
        <Card title="GPA Trend" subtitle="Performance over the last 6 months" className="lg:col-span-2">
          <div className="h-[250px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1F2E" vertical={false} />
                <XAxis 
                  dataKey="month" 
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
                  domain={[3.0, 4.0]}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF', borderRadius: '8px' }}
                  itemStyle={{ color: '#00FFFF' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="gpa" 
                  stroke="#00FFFF" 
                  strokeWidth={3}
                  dot={{ fill: '#00FFFF', strokeWidth: 2, r: 4, stroke: '#0A0F1A' }}
                  activeDot={{ r: 6, stroke: '#00FFFF', strokeWidth: 2, fill: '#0A0F1A' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Grades Table */}
      <Card title="Subject Breakdown" subtitle="Individual course scores and evaluations">
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead className="text-itu-cyan/40 uppercase tracking-widest border-b border-itu-cyan/10">
              <tr>
                <th className="pb-4 font-medium">Subject</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Score</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-itu-cyan-light">
              {gradesData.map((row, i) => (
                <tr key={i} className="border-b border-itu-cyan/5 hover:bg-itu-cyan/5 transition-colors group">
                  <td className="py-4 font-bold flex items-center gap-3">
                    <div className="p-1.5 rounded bg-itu-cyan/10 text-itu-cyan">
                      <BookOpen size={14} />
                    </div>
                    {row.subject}
                  </td>
                  <td className="py-4 text-itu-cyan/40 font-mono">{row.date}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{row.score}</span>
                      <span className="text-itu-cyan/20">/ {row.max}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter",
                      row.score >= 90 ? "bg-emerald-500/10 text-emerald-400" :
                      row.score >= 80 ? "bg-itu-cyan/10 text-itu-cyan" :
                      "bg-amber-500/10 text-amber-400"
                    )}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Requirements Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Next Grade Requirements" subtitle="What you need to reach the next milestone">
          <div className="space-y-4 mt-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-itu-cyan/60">Required GPA</span>
              <span className="text-itu-cyan-light font-bold">3.90</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-itu-cyan/60">Remaining Credits</span>
              <span className="text-itu-cyan-light font-bold">15</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-itu-cyan/60">Mandatory Projects</span>
              <span className="text-itu-cyan-light font-bold">2</span>
            </div>
            <div className="pt-4">
              <div className="flex justify-between text-[10px] text-itu-cyan/40 mb-1">
                <span>Overall Progress</span>
                <span>82%</span>
              </div>
              <div className="w-full h-1.5 bg-itu-bg rounded-full overflow-hidden">
                <div className="h-full bg-itu-cyan w-[82%] shadow-[0_0_8px_rgba(0,255,255,0.5)]" />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Academic Alerts" subtitle="Important notices regarding your studies">
          <div className="space-y-4 mt-4">
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 flex gap-3">
              <AlertCircle className="text-amber-500 shrink-0" size={16} />
              <div>
                <p className="text-[11px] font-bold text-amber-500 uppercase">Upcoming Final Exam</p>
                <p className="text-[10px] text-amber-500/70 mt-1">Database Systems final exam is scheduled for Oct 15. Ensure all assignments are submitted.</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex gap-3">
              <CheckCircle2 className="text-emerald-500 shrink-0" size={16} />
              <div>
                <p className="text-[11px] font-bold text-emerald-500 uppercase">Course Completed</p>
                <p className="text-[10px] text-emerald-500/70 mt-1">Congratulations! You have successfully completed Cloud Architecture (AWS).</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
