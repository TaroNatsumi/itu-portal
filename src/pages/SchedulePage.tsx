import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Video, 
  ChevronLeft, 
  ChevronRight,
  Users,
  CheckCircle2,
  XCircle,
  FileText,
  PlayCircle,
  BookOpen,
  Radio
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { cn } from '../lib/utils';
import { MOCK_MATERIALS, MOCK_LECTURES, Material } from '../data/materials';
import { Modal } from '../components/UI/Modal';
import { User } from '../types';

const SCHEDULE = [
  { 
    id: 1, 
    day: 'Monday', 
    time: '10:00 AM - 12:00 PM', 
    subject: 'Advanced React Patterns', 
    instructor: 'Dr. Sarah Chen', 
    room: 'Lab 402', 
    type: 'In-Person',
    status: 'Present'
  },
  { 
    id: 2, 
    day: 'Monday', 
    time: '02:00 PM - 04:00 PM', 
    subject: 'Cybersecurity Fundamentals', 
    instructor: 'Prof. Alex Rivera', 
    room: 'Teams Session', 
    type: 'Online',
    status: 'Present'
  },
  { 
    id: 3, 
    day: 'Tuesday', 
    time: '09:00 AM - 11:00 AM', 
    subject: 'Database Systems & SQL', 
    instructor: 'Dr. Emily Watson', 
    room: 'Hall B', 
    type: 'In-Person',
    status: 'Absent'
  },
  { 
    id: 4, 
    day: 'Wednesday', 
    time: '11:00 AM - 01:00 PM', 
    subject: 'Cloud Architecture (AWS)', 
    instructor: 'Ing. Michael Scott', 
    room: 'Teams Session', 
    type: 'Online',
    status: 'Present'
  },
  { 
    id: 5, 
    day: 'Thursday', 
    time: '10:00 AM - 12:00 PM', 
    subject: 'Advanced React Patterns', 
    instructor: 'Dr. Sarah Chen', 
    room: 'Lab 402', 
    type: 'In-Person',
    status: 'Present'
  }
];

interface SchedulePageProps {
  user: User;
}

export const SchedulePage: React.FC<SchedulePageProps> = ({ user }) => {
  const [view, setView] = useState<'Weekly' | 'Monthly'>('Weekly');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedHomework, setSelectedHomework] = useState<Material | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  // For demo purposes, assume today is Thursday (matches mock data date 2026-03-12)
  // Filter by user faculty if available, otherwise show all for demo
  const userFaculty = user.role === 'Applicant' ? (user as any).faculty : 'Artificial Intelligence'; // Default for demo
  
  const todayMaterials = MOCK_MATERIALS.filter(m => 
    m.date === '2026-03-12' && 
    (m.faculty === userFaculty || !userFaculty)
  );
  const eveningLectures = MOCK_LECTURES.filter(l => 
    l.isLive && 
    (l.faculty === userFaculty || !userFaculty)
  );

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const resetQuiz = () => {
    setSelectedHomework(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">Academic Schedule</h2>
          <p className="text-sm text-itu-cyan/40">Manage your classes and attendance</p>
        </div>
        
        <div className="flex items-center gap-3 bg-itu-card/30 p-1 rounded-lg border border-itu-cyan/10">
          <button 
            onClick={() => setView('Weekly')}
            className={cn(
              "px-4 py-1.5 rounded-md text-xs font-bold transition-all",
              view === 'Weekly' ? "bg-itu-cyan text-itu-bg" : "text-itu-cyan/40 hover:text-itu-cyan/60"
            )}
          >
            WEEKLY
          </button>
          <button 
            onClick={() => setView('Monthly')}
            className={cn(
              "px-4 py-1.5 rounded-md text-xs font-bold transition-all",
              view === 'Monthly' ? "bg-itu-cyan text-itu-bg" : "text-itu-cyan/40 hover:text-itu-cyan/60"
            )}
          >
            MONTHLY
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-itu-cyan/10 bg-itu-card/20">
              <div className="flex items-center gap-4">
                <h3 className="text-lg font-bold text-itu-cyan-light">October 2023</h3>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="p-1 h-auto"><ChevronLeft size={16} /></Button>
                  <Button variant="ghost" size="sm" className="p-1 h-auto"><ChevronRight size={16} /></Button>
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <CalendarIcon size={14} /> Today
              </Button>
            </div>

            <div className="p-6">
              {view === 'Weekly' ? (
                <div className="space-y-6">
                  {days.map((day) => {
                    const dayClasses = SCHEDULE.filter(s => s.day === day);
                    return (
                      <div key={day} className="space-y-3">
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-bold text-itu-cyan uppercase tracking-widest min-w-[100px]">{day}</span>
                          <div className="flex-1 h-px bg-itu-cyan/10" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-[100px]">
                          {dayClasses.length > 0 ? (
                            dayClasses.map((cls) => (
                              <div key={cls.id} className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/10 hover:border-itu-cyan/30 transition-all group relative overflow-hidden">
                                <div className={cn(
                                  "absolute top-0 left-0 w-1 h-full",
                                  cls.type === 'Online' ? "bg-itu-blue" : "bg-itu-cyan"
                                )} />
                                
                                <div className="flex justify-between items-start mb-3">
                                  <span className="text-[10px] font-mono text-itu-cyan/40">{cls.time}</span>
                                  <span className={cn(
                                    "text-[8px] font-bold uppercase px-1.5 py-0.5 rounded flex items-center gap-1",
                                    cls.status === 'Present' ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                                  )}>
                                    {cls.status === 'Present' ? <CheckCircle2 size={8} /> : <XCircle size={8} />}
                                    {cls.status}
                                  </span>
                                </div>
                                
                                <h4 className="text-xs font-bold text-itu-cyan-light group-hover:text-itu-cyan transition-colors mb-1">{cls.subject}</h4>
                                <p className="text-[10px] text-itu-cyan/40 mb-4">{cls.instructor}</p>
                                
                                <div className="flex items-center justify-between mt-auto">
                                  <div className="flex items-center gap-2 text-[10px] text-itu-cyan/60">
                                    {cls.type === 'Online' ? <Video size={12} /> : <MapPin size={12} />}
                                    <span>{cls.room}</span>
                                  </div>
                                  {cls.type === 'Online' && (
                                    <Button variant="ghost" size="sm" className="h-6 text-[8px] px-2 border border-itu-blue/30 text-itu-blue hover:bg-itu-blue/10">
                                      JOIN TEAMS
                                    </Button>
                                  )}
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="text-[10px] text-itu-cyan/20 italic py-2">No classes scheduled</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-7 gap-px bg-itu-cyan/10 border border-itu-cyan/10 rounded-lg overflow-hidden">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                    <div key={d} className="bg-itu-card/50 p-3 text-center text-[10px] font-bold text-itu-cyan uppercase tracking-widest">
                      {d}
                    </div>
                  ))}
                  {[...Array(35)].map((_, i) => {
                    const dayNum = i - 2; // Offset for October start
                    const isCurrentMonth = dayNum > 0 && dayNum <= 31;
                    return (
                      <div key={i} className={cn(
                        "bg-itu-bg aspect-square p-2 border-t border-itu-cyan/5 transition-colors hover:bg-itu-cyan/5",
                        !isCurrentMonth && "opacity-20"
                      )}>
                        <span className="text-[10px] font-mono text-itu-cyan/40">{isCurrentMonth ? dayNum : ''}</span>
                        {dayNum === 15 && (
                          <div className="mt-1 w-full h-1 bg-itu-cyan rounded-full shadow-[0_0_5px_rgba(0,255,255,0.5)]" />
                        )}
                        {dayNum === 20 && (
                          <div className="mt-1 w-full h-1 bg-itu-blue rounded-full" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          <Card title="Today's Materials" subtitle="Daily access to learning resources">
            <div className="space-y-4 mt-4">
              {todayMaterials.map((material) => (
                <div key={material.id} className="p-3 rounded-lg bg-itu-bg/40 border border-itu-cyan/5 hover:border-itu-cyan/20 transition-all group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan">
                      {material.type === 'video' ? <PlayCircle size={16} /> : 
                       material.type === 'documentation' ? <BookOpen size={16} /> : 
                       <FileText size={16} />}
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xs font-bold text-itu-cyan-light group-hover:text-itu-cyan transition-colors">{material.title}</h5>
                      <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest mt-1">{material.type}</p>
                    </div>
                    {material.type === 'video' ? (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => setSelectedVideo(material.url)}
                      >
                        <PlayCircle size={14} />
                      </Button>
                    ) : material.type === 'homework' ? (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0"
                        onClick={() => setSelectedHomework(material)}
                      >
                        <FileText size={14} />
                      </Button>
                    ) : (
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <ChevronRight size={14} />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Evening Broadcast" subtitle="Live faculty lectures">
            <div className="mt-4 space-y-4">
              {eveningLectures.length > 0 ? (
                eveningLectures.map((lecture) => (
                  <div key={lecture.id} className="p-4 rounded-xl bg-itu-blue/5 border border-itu-blue/20 relative overflow-hidden">
                    <div className="absolute top-2 right-2 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                      <span className="text-[8px] font-bold text-rose-500 uppercase tracking-widest">LIVE</span>
                    </div>
                    
                    <h5 className="text-sm font-bold text-itu-cyan-light mb-1">{lecture.title}</h5>
                    <p className="text-[10px] text-itu-cyan/60 mb-4">{lecture.instructor} • {lecture.faculty}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] text-itu-cyan/40">
                        <Clock size={12} />
                        <span>{lecture.startTime} - {lecture.endTime}</span>
                      </div>
                      <Button 
                        size="sm" 
                        className="h-8 bg-itu-blue hover:bg-itu-blue/80 text-white gap-2 text-[10px]"
                        onClick={() => setSelectedVideo(lecture.broadcastUrl || null)}
                      >
                        <Radio size={12} /> JOIN BROADCAST
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 border border-dashed border-itu-cyan/10 rounded-xl">
                  <Radio size={24} className="mx-auto text-itu-cyan/10 mb-2" />
                  <p className="text-[10px] text-itu-cyan/20 italic">No live broadcasts scheduled</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      <Modal 
        isOpen={!!selectedVideo} 
        onClose={() => setSelectedVideo(null)}
        title="Learning Material"
      >
        <div className="aspect-video w-full bg-black rounded-lg overflow-hidden border border-itu-cyan/20">
          {selectedVideo && (
            <iframe 
              width="100%" 
              height="100%" 
              src={selectedVideo} 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          )}
        </div>
      </Modal>

      <Modal 
        isOpen={!!selectedHomework} 
        onClose={resetQuiz}
        title={selectedHomework?.title || "Homework Test"}
      >
        <div className="space-y-6">
          {!quizSubmitted ? (
            <>
              <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/10">
                {selectedHomework?.url && selectedHomework.url !== '#' && (
                  <div className="aspect-video w-full bg-black rounded-lg overflow-hidden border border-itu-cyan/20 mb-6">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={selectedHomework.url} 
                      title="YouTube video player" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
                <p className="text-xs text-itu-cyan/60 mb-4">Complete this test to fulfill your daily homework requirement.</p>
                
                <div className="space-y-8">
                  {selectedHomework?.questions?.map((q, qIdx) => (
                    <div key={q.id} className="space-y-4">
                      <h4 className="text-sm font-bold text-itu-cyan-light">
                        {qIdx + 1}. {q.question}
                      </h4>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((option, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: oIdx })}
                            className={cn(
                              "w-full text-left p-3 rounded-lg border text-xs transition-all",
                              quizAnswers[q.id] === oIdx 
                                ? "bg-itu-cyan/20 border-itu-cyan text-itu-cyan" 
                                : "bg-itu-bg/20 border-itu-cyan/10 text-itu-cyan/60 hover:border-itu-cyan/30"
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button 
                glow 
                className="w-full" 
                onClick={handleQuizSubmit}
                disabled={Object.keys(quizAnswers).length !== (selectedHomework?.questions?.length || 0)}
              >
                SUBMIT TEST
              </Button>
            </>
          ) : (
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mx-auto">
                <CheckCircle2 size={40} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-itu-cyan-light">Test Completed!</h4>
                <p className="text-sm text-itu-cyan/40 mt-2">
                  Your results have been recorded. You scored {
                    selectedHomework?.questions?.filter(q => quizAnswers[q.id] === q.correct).length
                  } out of {selectedHomework?.questions?.length}.
                </p>
              </div>
              <Button variant="outline" className="w-full" onClick={resetQuiz}>
                CLOSE
              </Button>
            </div>
          )}
        </div>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Attendance Summary" subtitle="Your presence record for this semester">
          <div className="flex items-center gap-8 mt-4">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  className="text-itu-cyan/10"
                  strokeDasharray="100, 100"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-itu-cyan"
                  strokeDasharray="92, 100"
                  strokeWidth="3"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-itu-cyan">92%</span>
              </div>
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex justify-between text-xs">
                <span className="text-itu-cyan/60">Total Classes</span>
                <span className="text-itu-cyan-light">48</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-itu-cyan/60">Present</span>
                <span className="text-itu-cyan-light text-emerald-400">44</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-itu-cyan/60">Absent</span>
                <span className="text-itu-cyan-light text-rose-400">4</span>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Classroom Locations" subtitle="Quick guide to campus facilities">
          <div className="space-y-3 mt-4">
            {[
              { name: 'Lab 402', floor: '4th Floor', wing: 'West Wing' },
              { name: 'Hall B', floor: 'Ground Floor', wing: 'Main Building' },
              { name: 'Library Study', floor: '2nd Floor', wing: 'East Wing' },
            ].map((loc, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-itu-bg/40 border border-itu-cyan/5">
                <div className="flex items-center gap-3">
                  <MapPin size={14} className="text-itu-cyan/40" />
                  <span className="text-xs font-bold text-itu-cyan-light">{loc.name}</span>
                </div>
                <span className="text-[10px] text-itu-cyan/30 uppercase tracking-widest">{loc.floor} • {loc.wing}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
