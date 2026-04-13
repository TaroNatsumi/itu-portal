import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronRight,
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { cn } from '../lib/utils';
import { FACULTIES } from '../data/faculties';

interface FacultySelectionProps {
  onSelect: (faculty: string) => void;
}

export const FacultySelection: React.FC<FacultySelectionProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-itu-bg py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl font-bold text-itu-cyan tracking-tighter uppercase">Select Your Specialty</h2>
          <p className="text-itu-cyan/60 max-w-lg mx-auto">
            Choose the faculty you wish to join. Your entrance examination will be tailored to your selected field.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FACULTIES.map((faculty, index) => (
            <motion.div
              key={faculty.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="group hover:border-itu-cyan/50 transition-all cursor-pointer h-full flex flex-col"
                onClick={() => onSelect(faculty.title)}
              >
                <div className="flex items-start gap-4 p-4">
                  <div className={cn("p-3 rounded-xl bg-itu-bg border border-itu-cyan/20", faculty.color)}>
                    {React.cloneElement(faculty.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-itu-cyan-light group-hover:text-itu-cyan transition-colors">
                      {faculty.title}
                    </h3>
                    <p className="text-xs text-itu-cyan/40 mt-1 leading-relaxed line-clamp-2">
                      {faculty.description}
                    </p>
                  </div>
                  <div className="self-center text-itu-cyan/20 group-hover:text-itu-cyan transition-colors">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[10px] text-itu-cyan/20 uppercase tracking-[0.3em]">
            International Technology University • Admissions 2026
          </p>
        </div>
      </div>
    </div>
  );
};
