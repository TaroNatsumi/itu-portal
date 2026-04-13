import React, { useState } from 'react';
import { 
  Users, 
  BookOpen, 
  Star, 
  DollarSign, 
  Plus, 
  Video, 
  MessageSquare, 
  Calendar as CalendarIcon,
  ChevronRight,
  MoreVertical,
  TrendingUp,
  Upload,
  CheckCircle2,
  XCircle,
  Send,
  FileText,
  GraduationCap,
  ShieldCheck,
  Radio,
  PlayCircle,
  Link as LinkIcon
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Modal } from '../components/UI/Modal';
import { cn } from '../lib/utils';

const performanceData = [
  { name: 'React', rating: 4.8, students: 120 },
  { name: 'Node.js', rating: 4.5, students: 85 },
  { name: 'Cloud', rating: 4.9, students: 64 },
  { name: 'Security', rating: 4.2, students: 95 },
];

export const TeacherDashboard = () => {
  const [isLectureModalOpen, setIsLectureModalOpen] = useState(false);
  const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
  const [isAQADModalOpen, setIsAQADModalOpen] = useState(false);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [isMaterialsModalOpen, setIsMaterialsModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">Instructor Console</h2>
          <p className="text-sm text-itu-cyan/40">Manage your courses, students, and content</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant={isBroadcasting ? "glow" : "outline"} 
            className={cn("gap-2", isBroadcasting && "bg-rose-500 border-rose-500 text-white")}
            onClick={() => setIsBroadcasting(!isBroadcasting)}
          >
            <Radio size={18} className={cn(isBroadcasting && "animate-pulse")} /> 
            {isBroadcasting ? "Stop Broadcast" : "Start Evening Broadcast"}
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => setIsMaterialsModalOpen(true)}>
            <BookOpen size={18} /> Daily Materials
          </Button>
          <Button className="gap-2" onClick={() => setIsLectureModalOpen(true)}>
            <Plus size={18} /> Create Lecture
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile & Quick Stats */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full border-2 border-itu-cyan p-1">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" 
                  alt="Instructor" 
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 rounded-full border-2 border-itu-card flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-itu-cyan-light">Dr. Sarah Chen</h3>
            <p className="text-xs text-itu-cyan/40 mb-6 uppercase tracking-widest">Senior Instructor</p>
            
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-itu-cyan/10">
              <div>
                <p className="text-lg font-bold text-itu-cyan">4.9</p>
                <p className="text-[10px] text-itu-cyan/40 uppercase">Avg Rating</p>
              </div>
              <div>
                <p className="text-lg font-bold text-itu-cyan">364</p>
                <p className="text-[10px] text-itu-cyan/40 uppercase">Students</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-6 gap-2" onClick={() => setIsAQADModalOpen(true)}>
              <Send size={14} /> Submit to AQAD
            </Button>
          </Card>

          <Card title="Upcoming Sessions">
            <div className="space-y-4 mt-4">
              {[
                { time: '10:00 AM', title: 'React Performance', group: 'G-204' },
                { time: '02:30 PM', title: 'Node.js Streams', group: 'G-102' },
              ].map((session, i) => (
                <div key={i} className="flex gap-4 items-start p-3 rounded-lg bg-itu-bg/40 border border-itu-cyan/5">
                  <div className="text-center min-w-[60px]">
                    <p className="text-xs font-bold text-itu-cyan">{session.time.split(' ')[0]}</p>
                    <p className="text-[8px] text-itu-cyan/40">{session.time.split(' ')[1]}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-itu-cyan-light">{session.title}</p>
                    <p className="text-[10px] text-itu-cyan/40">Room: {session.group}</p>
                  </div>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full text-[10px]">View Calendar</Button>
            </div>
          </Card>
        </div>

        {/* Main Dashboard Area */}
        <div className="lg:col-span-3 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-itu-card to-itu-bg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Revenue</p>
                  <h4 className="text-2xl font-bold text-itu-cyan-light mt-1">$12,450</h4>
                </div>
                <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan">
                  <DollarSign size={18} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-[10px] text-emerald-400">
                <TrendingUp size={12} /> +12% from last month
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-itu-card to-itu-bg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Active Courses</p>
                  <h4 className="text-2xl font-bold text-itu-cyan-light mt-1">8</h4>
                </div>
                <div className="p-2 rounded bg-itu-blue/10 text-itu-blue">
                  <BookOpen size={18} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-[10px] text-itu-cyan/40">
                2 courses pending review
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-itu-card to-itu-bg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Unread Q&A</p>
                  <h4 className="text-2xl font-bold text-itu-cyan-light mt-1">24</h4>
                </div>
                <div className="p-2 rounded bg-purple-500/10 text-purple-500">
                  <MessageSquare size={18} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-[10px] text-rose-400">
                12 urgent requests
              </div>
            </Card>
          </div>

          <Card title="Course Performance" subtitle="Student ratings and enrollment by course">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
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
                    cursor={{ fill: 'rgba(0, 255, 255, 0.05)' }}
                    contentStyle={{ backgroundColor: '#1A1F2E', border: '1px solid #00FFFF', borderRadius: '8px' }}
                    itemStyle={{ color: '#00FFFF' }}
                  />
                  <Bar dataKey="rating" fill="#00FFFF" radius={[4, 4, 0, 0]} barSize={40}>
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#00FFFF' : '#1E90FF'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Student Management" subtitle="Quick access to grading and attendance">
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left text-xs">
                <thead className="text-itu-cyan/40 uppercase tracking-widest border-b border-itu-cyan/10">
                  <tr>
                    <th className="pb-4 font-medium">Student</th>
                    <th className="pb-4 font-medium">Course</th>
                    <th className="pb-4 font-medium">Attendance</th>
                    <th className="pb-4 font-medium">Grade</th>
                    <th className="pb-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-itu-cyan-light">
                  {[
                    { name: 'Alex Rivera', course: 'React Patterns', attendance: '95%', grade: 'A' },
                    { name: 'Jordan Smith', course: 'React Patterns', attendance: '82%', grade: 'B+' },
                    { name: 'Taylor Wong', course: 'Node.js Streams', attendance: '100%', grade: 'A+' },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-itu-cyan/5 hover:bg-itu-cyan/5 transition-colors group">
                      <td className="py-4 font-bold">{row.name}</td>
                      <td className="py-4 text-itu-cyan/60">{row.course}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1 bg-itu-bg rounded-full overflow-hidden">
                            <div className="h-full bg-itu-cyan" style={{ width: row.attendance }} />
                          </div>
                          <span>{row.attendance}</span>
                        </div>
                      </td>
                      <td className="py-4 font-mono text-itu-cyan font-bold">{row.grade}</td>
                      <td className="py-4 text-right">
                        <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={() => setIsGradeModalOpen(true)}>
                          Update Grade
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isMaterialsModalOpen} onClose={() => setIsMaterialsModalOpen(false)} title="Manage Daily Materials">
        <form className="space-y-6">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/10">
              <h4 className="text-xs font-bold text-itu-cyan uppercase tracking-widest mb-4">Today's Content (March 12, 2026)</h4>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">YouTube Video URL</label>
                  <div className="relative">
                    <PlayCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={16} />
                    <input type="text" placeholder="https://youtube.com/watch?v=..." className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Documentation Link</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={16} />
                    <input type="text" placeholder="https://docs.google.com/..." className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Homework Description</label>
                  <textarea placeholder="Describe the daily task for students..." className="w-full h-24 bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all resize-none" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Target Faculty</label>
              <select className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all appearance-none text-itu-cyan-light">
                <option>Artificial Intelligence</option>
                <option>Cybersecurity</option>
                <option>Software Engineering</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsMaterialsModalOpen(false)}>Cancel</Button>
            <Button glow className="flex-1">Update Materials</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isLectureModalOpen} onClose={() => setIsLectureModalOpen(false)} title="Create New Lecture">
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Lecture Title</label>
            <input type="text" placeholder="e.g. Advanced State Management" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Course</label>
              <select className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all appearance-none text-itu-cyan-light">
                <option>Advanced React Patterns</option>
                <option>Node.js Streams</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Date</label>
              <input type="date" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all text-itu-cyan-light" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Upload Materials</label>
            <div className="border-2 border-dashed border-itu-cyan/20 rounded-xl p-8 text-center hover:border-itu-cyan/50 transition-all cursor-pointer group">
              <Upload className="mx-auto text-itu-cyan/20 group-hover:text-itu-cyan transition-colors mb-2" size={32} />
              <p className="text-xs text-itu-cyan/40">Drag & drop lecture video or PDF materials</p>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsLectureModalOpen(false)}>Cancel</Button>
            <Button glow className="flex-1">Publish Lecture</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isGradeModalOpen} onClose={() => setIsGradeModalOpen(false)} title="Update Student Grade">
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/10">
            <div className="w-12 h-12 rounded-full bg-itu-cyan/10 flex items-center justify-center text-itu-cyan font-bold">AR</div>
            <div>
              <h4 className="text-sm font-bold text-itu-cyan-light">Alex Rivera</h4>
              <p className="text-[10px] text-itu-cyan/40">Course: Advanced React Patterns</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Assignment</label>
              <select className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all appearance-none text-itu-cyan-light">
                <option>Final Project</option>
                <option>Midterm Exam</option>
                <option>Lab Assignment 3</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Score (0-100)</label>
              <input type="number" placeholder="95" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Feedback</label>
            <textarea placeholder="Great work on the component architecture..." className="w-full h-32 bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all resize-none" />
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsGradeModalOpen(false)}>Cancel</Button>
            <Button glow className="flex-1">Submit Grade</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isAQADModalOpen} onClose={() => setIsAQADModalOpen(false)} title="Submit Course for Review">
        <div className="space-y-6 text-center">
          <div className="w-20 h-20 rounded-full bg-itu-cyan/10 flex items-center justify-center text-itu-cyan mx-auto mb-4">
            <ShieldCheck size={40} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-itu-cyan-light">Quality Assurance Submission</h4>
            <p className="text-xs text-itu-cyan/40 mt-2 max-w-sm mx-auto">
              You are about to submit "Advanced React Patterns" for AQAD review. This will audit all materials, assessments, and student performance data.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/10 text-left space-y-3">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-itu-cyan/60">Lectures Uploaded</span>
              <span className="text-emerald-400 font-bold">12/12</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-itu-cyan/60">Assessments Defined</span>
              <span className="text-emerald-400 font-bold">4/4</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-itu-cyan/60">Average Student Rating</span>
              <span className="text-itu-cyan font-bold">4.8/5.0</span>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsAQADModalOpen(false)}>Back</Button>
            <Button glow className="flex-1">Confirm Submission</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
