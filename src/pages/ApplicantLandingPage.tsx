import React from 'react';
import { motion } from 'motion/react';
import { 
  UserPlus, 
  FileText, 
  ShieldCheck, 
  Zap, 
  ChevronRight,
  LogIn,
  ArrowLeft
} from 'lucide-react';
import { Button } from '../components/UI/Button';

interface ApplicantLandingPageProps {
  onLogin: () => void;
  onBack: () => void;
  onBeginApplication: () => void;
}

export const ApplicantLandingPage: React.FC<ApplicantLandingPageProps> = ({ onLogin, onBack, onBeginApplication }) => {
  return (
    <div className="min-h-screen bg-itu-bg text-itu-cyan-light">
      {/* Header with Login Button */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-itu-cyan/10 bg-itu-bg/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex justify-between items-center">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-itu-cyan/40 hover:text-itu-cyan transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Back to Home</span>
          </button>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-itu-cyan/20 uppercase tracking-widest hidden sm:inline">Already have an account?</span>
            <Button variant="outline" size="sm" className="gap-2 px-6" onClick={onLogin}>
              <LogIn size={14} />
              LOGIN
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl font-bold tracking-tighter mb-4">APPLICANT PORTAL</h1>
              <p className="text-itu-cyan/40 uppercase tracking-[0.3em] text-xs">Initialize your academic journey</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                { 
                  icon: <UserPlus className="text-itu-cyan" />, 
                  title: "Step 1: Profile", 
                  desc: "Create your digital identity and upload your credentials." 
                },
                { 
                  icon: <FileText className="text-itu-blue" />, 
                  title: "Step 2: Documents", 
                  desc: "Submit your transcripts and portfolio for evaluation." 
                },
                { 
                  icon: <ShieldCheck className="text-emerald-400" />, 
                  title: "Step 3: Verification", 
                  desc: "Our AI-driven system verifies your data in real-time." 
                }
              ].map((step, i) => (
                <div key={i} className="glass-card p-8 border-itu-cyan/10 text-center">
                  <div className="w-16 h-16 rounded-full bg-itu-cyan/5 border border-itu-cyan/20 flex items-center justify-center mx-auto mb-6">
                    {step.icon}
                  </div>
                  <h3 className="font-bold mb-2">{step.title}</h3>
                  <p className="text-xs text-itu-cyan/40 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-12 border-itu-cyan/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <Zap className="text-itu-cyan/10" size={120} />
              </div>
              
              <div className="relative z-10">
                <h2 className="text-3xl font-bold tracking-tight mb-6">START NEW APPLICATION</h2>
                <p className="text-itu-cyan/60 mb-8 max-w-lg">
                  You are about to begin the application process for the 2026 academic year. 
                  Please ensure you have all necessary documentation ready.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-itu-cyan/40">
                    <div className="w-1.5 h-1.5 rounded-full bg-itu-cyan" />
                    <span>Estimated time: 15-20 minutes</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-itu-cyan/40">
                    <div className="w-1.5 h-1.5 rounded-full bg-itu-cyan" />
                    <span>Required: ID, Transcripts, Motivation Letter</span>
                  </div>
                </div>

                <Button 
                  glow 
                  className="mt-10 px-10 py-6 text-lg tracking-widest group"
                  onClick={onBeginApplication}
                >
                  BEGIN APPLICATION
                  <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
