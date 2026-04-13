import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Upload, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Globe,
  User,
  Mail,
  Phone
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { cn } from '../lib/utils';

interface ApplicationFormProps {
  onBack: () => void;
  onSubmit: (data: { name: string }) => void;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ onBack, onSubmit }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [idUploaded, setIdUploaded] = useState(false);
  const [idPreview, setIdPreview] = useState<string | null>(null);
  const [name, setName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdPreview(reader.result as string);
        setIdUploaded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!idUploaded) {
      alert('Please upload your ID Card Photo to proceed.');
      return;
    }
    setIsSubmitted(true);
    setTimeout(() => {
      onSubmit({ name });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-itu-bg p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-12 text-center max-w-md border-itu-cyan/30"
        >
          <div className="w-20 h-20 rounded-full bg-itu-cyan/10 border border-itu-cyan/30 flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="text-itu-cyan" size={40} />
          </div>
          <h2 className="text-3xl font-bold text-itu-cyan mb-4">APPLICATION SUBMITTED</h2>
          <p className="text-itu-cyan/60 mb-8 leading-relaxed">
            Your registration for admission has been received. Our admissions committee will review your profile and contact you via email within 3-5 business days.
          </p>
          <div className="w-full h-1 bg-itu-cyan/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 3 }}
              className="h-full bg-itu-cyan shadow-[0_0_10px_rgba(0,255,255,0.5)]"
            />
          </div>
          <p className="text-[10px] text-itu-cyan/20 mt-4 uppercase tracking-widest">Redirecting to portal...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-itu-bg text-itu-cyan-light pb-20">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-itu-cyan/10 bg-itu-bg/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-itu-cyan/40 hover:text-itu-cyan transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Cancel Application</span>
          </button>
        </div>
      </header>

      <main className="pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-4xl font-bold tracking-tighter mb-2">ADMISSION REGISTRATION</h1>
              <p className="text-itu-cyan/40 uppercase tracking-[0.2em] text-[10px]">Academic Year 2026-2027</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="glass-card p-8 border-itu-cyan/10 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-itu-cyan/60 border-b border-itu-cyan/10 pb-4 mb-6">
                  Personal Information
                </h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                        <input 
                          required
                          type="email" 
                          placeholder="john@example.com"
                          className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                        <input 
                          required
                          type="tel" 
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-itu-bg/50 border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan focus:ring-1 focus:ring-itu-cyan/50 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Identification Documents */}
              <div className="glass-card p-8 border-itu-cyan/10 space-y-6">
                <div className="flex justify-between items-center border-b border-itu-cyan/10 pb-4 mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-itu-cyan/60">
                    Identification Documents
                  </h3>
                  <span className="text-[8px] text-itu-cyan/20 uppercase tracking-widest bg-itu-cyan/5 px-2 py-1 rounded">Required Section</span>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1 flex items-center gap-2">
                        <User size={14} className="text-itu-cyan/40" />
                        ID Card / Passport Photo
                      </label>
                      <span className="text-[8px] text-rose-500/60 uppercase tracking-widest">Required</span>
                    </div>
                    <div 
                      className={cn(
                        "relative border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer group overflow-hidden min-h-[160px] flex flex-col items-center justify-center",
                        idUploaded 
                          ? "border-emerald-500/50 bg-emerald-500/5" 
                          : "border-itu-cyan/20 hover:border-itu-cyan/50 bg-itu-cyan/5"
                      )}
                    >
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      />
                      {idPreview ? (
                        <div className="absolute inset-0 w-full h-full">
                          <img 
                            src={idPreview} 
                            alt="ID Preview" 
                            className="w-full h-full object-cover opacity-40"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-itu-bg/40 backdrop-blur-[2px]">
                            <CheckCircle2 className="text-emerald-500 mb-2" size={24} />
                            <p className="text-xs text-emerald-500 font-bold">ID Card Photo Uploaded</p>
                            <p className="text-[8px] text-emerald-500/60 mt-1 uppercase tracking-widest">Click to change</p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <Upload className="mx-auto text-itu-cyan/40 group-hover:text-itu-cyan transition-colors mb-2" size={24} />
                          <p className="text-xs text-itu-cyan/60 font-bold">Upload ID Card Photo</p>
                          <p className="text-[8px] text-itu-cyan/40 mt-1 uppercase tracking-widest">JPG, PNG (Max 5MB)</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Academic Documents */}
              <div className="glass-card p-8 border-itu-cyan/10 space-y-6">
                <div className="flex justify-between items-center border-b border-itu-cyan/10 pb-4 mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-itu-cyan/60">
                    Academic Documents
                  </h3>
                  <span className="text-[8px] text-itu-cyan/20 uppercase tracking-widest bg-itu-cyan/5 px-2 py-1 rounded">Optional Section</span>
                </div>
                
                <div className="space-y-6">
                  {/* Diploma */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1 flex items-center gap-2">
                        <FileText size={14} className="text-itu-cyan/40" />
                        High School Diploma / Degree
                      </label>
                      <span className="text-[8px] text-itu-cyan/20 uppercase tracking-widest">Optional</span>
                    </div>
                    <div className="border-2 border-dashed border-itu-cyan/10 rounded-xl p-8 text-center hover:border-itu-cyan/30 transition-colors cursor-pointer group">
                      <Upload className="mx-auto text-itu-cyan/20 group-hover:text-itu-cyan/40 transition-colors mb-2" size={24} />
                      <p className="text-xs text-itu-cyan/40">Drag and drop your diploma or click to browse</p>
                      <p className="text-[8px] text-itu-cyan/20 mt-1 uppercase tracking-widest">PDF, JPG, PNG (Max 10MB)</p>
                    </div>
                  </div>

                  {/* English Proficiency */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1 flex items-center gap-2">
                        <Globe size={14} className="text-itu-cyan/40" />
                        English Proficiency (IELTS/TOEFL)
                      </label>
                      <span className="text-[8px] text-itu-cyan/20 uppercase tracking-widest">Optional</span>
                    </div>
                    <div className="border-2 border-dashed border-itu-cyan/10 rounded-xl p-8 text-center hover:border-itu-cyan/30 transition-colors cursor-pointer group">
                      <Upload className="mx-auto text-itu-cyan/20 group-hover:text-itu-cyan/40 transition-colors mb-2" size={24} />
                      <p className="text-xs text-itu-cyan/40">Upload test results or certificate</p>
                      <p className="text-[8px] text-itu-cyan/20 mt-1 uppercase tracking-widest">PDF, JPG, PNG (Max 5MB)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3 px-2">
                <input type="checkbox" required className="mt-1 accent-itu-cyan" />
                <p className="text-[10px] text-itu-cyan/40 leading-relaxed">
                  I certify that all information provided in this application is accurate and complete. I understand that any false information may result in the rejection of my application or dismissal from ITU University.
                </p>
              </div>

              <div className="pt-4">
                <Button glow size="lg" className="w-full py-6 text-lg tracking-[0.2em]">
                  SUBMIT APPLICATION
                </Button>
              </div>
            </form>

            <div className="mt-12 p-4 rounded-lg bg-itu-cyan/5 border border-itu-cyan/10 flex items-start gap-3">
              <AlertCircle className="text-itu-cyan/40 shrink-0" size={18} />
              <p className="text-[10px] text-itu-cyan/40 leading-relaxed italic">
                Note: While the diploma and English proficiency documents are optional at this stage, they will be required for final enrollment if your application is accepted.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
