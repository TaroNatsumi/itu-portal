import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ChevronRight, 
  BookOpen, 
  Target, 
  Users, 
  Zap,
  Plus,
  Minus
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { FACULTIES, Faculty } from '../data/faculties';
import { cn } from '../lib/utils';

interface FacultiesPageProps {
  onBack: () => void;
}

export const FacultiesPage: React.FC<FacultiesPageProps> = ({ onBack }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedFaculty = FACULTIES.find(f => f.id === selectedId);

  return (
    <div className="min-h-screen bg-itu-bg text-itu-cyan-light pb-20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-itu-cyan/10 bg-itu-bg/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center gap-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-itu-cyan/40 hover:text-itu-cyan transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Return</span>
          </button>
          <div className="h-4 w-px bg-itu-cyan/10" />
          <h1 className="text-sm font-bold uppercase tracking-[0.3em]">Academic Faculties</h1>
        </div>
      </header>

      <main className="pt-32 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Faculty List */}
          <div className="lg:col-span-5 space-y-4">
            <div className="mb-8">
              <h2 className="text-4xl font-bold tracking-tighter mb-2">EXPLORE OUR<br />DEPARTMENTS</h2>
              <p className="text-xs text-itu-cyan/40 uppercase tracking-widest">Select a faculty to view curriculum details</p>
            </div>

            <div className="space-y-2">
              {FACULTIES.map((faculty) => (
                <button
                  key={faculty.id}
                  onClick={() => setSelectedId(faculty.id)}
                  className={cn(
                    "w-full text-left p-6 rounded-xl border transition-all duration-300 group relative overflow-hidden",
                    selectedId === faculty.id 
                      ? "bg-itu-cyan/10 border-itu-cyan shadow-[0_0_20px_rgba(0,255,255,0.1)]" 
                      : "bg-itu-bg border-itu-cyan/10 hover:border-itu-cyan/30"
                  )}
                >
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-10 h-10 rounded-lg bg-itu-bg border border-itu-cyan/20 flex items-center justify-center transition-transform group-hover:scale-110",
                        selectedId === faculty.id && "border-itu-cyan"
                      )}>
                        {React.cloneElement(faculty.icon as React.ReactElement, { size: 20 })}
                      </div>
                      <div>
                        <h3 className="font-bold tracking-tight">{faculty.title}</h3>
                        <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Department ID: {faculty.id.toUpperCase()}</p>
                      </div>
                    </div>
                    <ChevronRight 
                      size={18} 
                      className={cn(
                        "text-itu-cyan/20 transition-all",
                        selectedId === faculty.id ? "text-itu-cyan translate-x-0" : "group-hover:translate-x-1"
                      )} 
                    />
                  </div>
                  {selectedId === faculty.id && (
                    <motion.div 
                      layoutId="active-bg"
                      className="absolute inset-0 bg-gradient-to-r from-itu-cyan/5 to-transparent"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Faculty Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {selectedFaculty ? (
                <motion.div
                  key={selectedFaculty.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card p-8 md:p-12 border-itu-cyan/20 min-h-[600px] flex flex-col"
                >
                  <div className="flex items-start justify-between mb-12">
                    <div>
                      <div className={cn("inline-block p-3 rounded-xl bg-itu-bg border border-itu-cyan/20 mb-6", selectedFaculty.color)}>
                        {React.cloneElement(selectedFaculty.icon as React.ReactElement, { size: 32 })}
                      </div>
                      <h2 className="text-4xl font-bold tracking-tighter mb-4">{selectedFaculty.title}</h2>
                      <p className="text-itu-cyan/60 leading-relaxed text-lg font-light">
                        {selectedFaculty.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="p-4 rounded-xl bg-itu-cyan/5 border border-itu-cyan/10">
                      <BookOpen size={18} className="text-itu-cyan mb-3" />
                      <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Duration</h4>
                      <p className="text-sm font-medium">3 Academic Years</p>
                    </div>
                    <div className="p-4 rounded-xl bg-itu-cyan/5 border border-itu-cyan/10">
                      <Target size={18} className="text-itu-cyan mb-3" />
                      <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Focus</h4>
                      <p className="text-sm font-medium">Practical & Research</p>
                    </div>
                    <div className="p-4 rounded-xl bg-itu-cyan/5 border border-itu-cyan/10">
                      <Users size={18} className="text-itu-cyan mb-3" />
                      <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Capacity</h4>
                      <p className="text-sm font-medium">120 Students / Year</p>
                    </div>
                  </div>

                  <div className="space-y-8 flex-grow">
                    <h3 className="text-xl font-bold tracking-tight border-b border-itu-cyan/10 pb-4 flex items-center gap-3">
                      <Zap size={20} className="text-itu-cyan" />
                      CURRICULUM OVERVIEW
                    </h3>
                    
                    <div className="space-y-6">
                      {selectedFaculty.curriculum.map((year) => (
                        <div key={year.year} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-itu-cyan/20">
                          <div className="absolute left-[-4px] top-0 w-2 h-2 rounded-full bg-itu-cyan" />
                          <h4 className="text-sm font-bold text-itu-cyan mb-4 uppercase tracking-widest">Year {year.year}</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {year.subjects.map((subject, idx) => (
                              <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-itu-bg border border-itu-cyan/5 text-xs text-itu-cyan/80">
                                <div className="w-1 h-1 rounded-full bg-itu-cyan/40" />
                                {subject}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-itu-cyan/10 flex justify-between items-center">
                    <div className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">
                      Ready to join this faculty?
                    </div>
                    <Button glow className="px-8">
                      APPLY NOW
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-itu-cyan/10 rounded-3xl">
                  <div className="w-20 h-20 rounded-full bg-itu-cyan/5 flex items-center justify-center mb-6">
                    <BookOpen size={40} className="text-itu-cyan/20" />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight mb-2">SELECT A FACULTY</h3>
                  <p className="text-itu-cyan/40 max-w-xs">
                    Choose a department from the list to explore detailed descriptions and class coverage.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};
