import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  PlayCircle, 
  Download, 
  MessageSquare, 
  Clock, 
  BookOpen,
  ChevronRight
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { cn } from '../lib/utils';

const COURSES = [
  { 
    id: 1, 
    title: 'Advanced React Patterns', 
    instructor: 'Dr. Sarah Chen', 
    progress: 75, 
    status: 'In Progress',
    thumbnail: 'https://picsum.photos/seed/react/400/225',
    modules: 12,
    completedModules: 9
  },
  { 
    id: 2, 
    title: 'Cybersecurity Fundamentals', 
    instructor: 'Prof. Alex Rivera', 
    progress: 40, 
    status: 'In Progress',
    thumbnail: 'https://picsum.photos/seed/security/400/225',
    modules: 10,
    completedModules: 4
  },
  { 
    id: 3, 
    title: 'Cloud Architecture (AWS)', 
    instructor: 'Ing. Michael Scott', 
    progress: 100, 
    status: 'Completed',
    thumbnail: 'https://picsum.photos/seed/cloud/400/225',
    modules: 15,
    completedModules: 15
  },
  { 
    id: 4, 
    title: 'Database Systems & SQL', 
    instructor: 'Dr. Emily Watson', 
    progress: 0, 
    status: 'All',
    thumbnail: 'https://picsum.photos/seed/db/400/225',
    modules: 8,
    completedModules: 0
  }
];

export const CoursesPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = COURSES.filter(course => {
    const matchesFilter = activeFilter === 'All' || course.status === activeFilter;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">Curriculum Explorer</h2>
          <p className="text-sm text-itu-cyan/40">Access your learning materials and lectures</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/30" size={16} />
            <input 
              type="text" 
              placeholder="Filter courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-itu-card/50 border border-itu-cyan/20 rounded-lg py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-itu-cyan transition-all"
            />
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Filter size={14} /> Filter
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-itu-card/30 rounded-lg border border-itu-cyan/10 w-fit">
        {['All', 'In Progress', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={cn(
              "px-4 py-1.5 rounded-md text-xs font-bold transition-all",
              activeFilter === tab 
                ? "bg-itu-cyan text-itu-bg shadow-[0_0_10px_rgba(0,255,255,0.3)]" 
                : "text-itu-cyan/40 hover:text-itu-cyan/60"
            )}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <motion.div
            key={course.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group"
          >
            <Card className="p-0 overflow-hidden border-itu-cyan/10 hover:border-itu-cyan/40 transition-all duration-500">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-itu-bg/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <Button glow className="rounded-full w-12 h-12 p-0">
                    <PlayCircle size={24} />
                  </Button>
                </div>
                {course.progress === 100 && (
                  <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[8px] font-bold px-2 py-1 rounded uppercase tracking-widest shadow-lg">
                    Completed
                  </div>
                )}
              </div>
              
              <div className="p-5 space-y-4">
                <div>
                  <h4 className="font-bold text-itu-cyan-light group-hover:text-itu-cyan transition-colors line-clamp-1">{course.title}</h4>
                  <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest mt-1">{course.instructor}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-itu-cyan/60">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full h-1 bg-itu-bg rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-itu-cyan shadow-[0_0_8px_rgba(0,255,255,0.5)] transition-all duration-1000"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-itu-cyan/5">
                  <div className="flex gap-3">
                    <button className="text-itu-cyan/40 hover:text-itu-cyan transition-colors" title="Download Materials">
                      <Download size={16} />
                    </button>
                    <button className="text-itu-cyan/40 hover:text-itu-cyan transition-colors" title="Q&A Discussion">
                      <MessageSquare size={16} />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-itu-cyan/30">
                    <BookOpen size={12} />
                    <span>{course.completedModules}/{course.modules} Modules</span>
                  </div>
                </div>

                <Button variant="secondary" className="w-full text-xs gap-2 group/btn">
                  Watch Lecture <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
