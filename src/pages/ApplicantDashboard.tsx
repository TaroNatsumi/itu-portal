import React, { useState, useEffect } from 'react';
import { 
  ClipboardCheck, 
  Upload, 
  Play, 
  Bell, 
  FileText, 
  CheckCircle2, 
  Clock,
  ArrowRight,
  AlertCircle,
  Timer
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Modal } from '../components/UI/Modal';
import { cn } from '../lib/utils';

import { User } from '../types';

interface ApplicantDashboardProps {
  initialFaculty?: string | null;
  user: User;
}

export const ApplicantDashboard: React.FC<ApplicantDashboardProps> = ({ initialFaculty, user }) => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isExamModalOpen, setIsExamModalOpen] = useState(initialFaculty ? true : false);
  const [examStarted, setExamStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes in seconds
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [examFinished, setExamFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  const questions = [
    {
      q: "What is the time complexity of searching for an element in a balanced binary search tree?",
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
      correct: 2
    },
    {
      q: "Which data structure uses LIFO (Last In First Out) principle?",
      options: ['Queue', 'Stack', 'Linked List', 'Hash Table'],
      correct: 1
    },
    {
      q: "In the context of AI, what does 'ML' stand for?",
      options: ['Main Logic', 'Machine Learning', 'Meta Language', 'Memory Link'],
      correct: 1
    },
    {
      q: "Which protocol is used for secure communication over a computer network?",
      options: ['HTTP', 'FTP', 'HTTPS', 'SMTP'],
      correct: 2
    },
    {
      q: "What is the primary purpose of a firewall?",
      options: ['Speed up internet', 'Monitor network traffic', 'Store passwords', 'Create backups'],
      correct: 1
    }
  ];

  useEffect(() => {
    if (initialFaculty) {
      setIsExamModalOpen(true);
    }
  }, [initialFaculty]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (examStarted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStarted, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finishExam();
    }
  };

  const finishExam = () => {
    setExamStarted(false);
    setExamFinished(true);
    
    // Calculate score
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) {
        correctCount++;
      }
    });
    
    const finalScore = (correctCount / questions.length) * 100;
    setScore(finalScore);
  };

  const steps = [
    { id: 1, label: 'Registered', status: 'completed' },
    { id: 2, label: 'Documents', status: 'current' },
    { id: 3, label: 'Exam', status: 'pending' },
    { id: 4, label: 'Decision', status: 'pending' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Welcome Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-itu-cyan tracking-tight uppercase tracking-tighter">Applicant Terminal</h2>
        <p className="text-itu-cyan/60">Complete your application process to join the ITU family.</p>
      </div>

      {/* Stepper */}
      <Card className="py-8">
        <div className="flex items-center justify-between max-w-3xl mx-auto relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-itu-cyan/10 -translate-y-1/2 z-0" />
          
          {steps.map((step, i) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                step.status === 'completed' ? "bg-itu-cyan border-itu-cyan text-itu-bg shadow-[0_0_15px_rgba(0,255,255,0.5)]" :
                step.status === 'current' ? "bg-itu-card border-itu-cyan text-itu-cyan shadow-[0_0_10px_rgba(0,255,255,0.3)]" :
                "bg-itu-card border-itu-cyan/20 text-itu-cyan/20"
              )}>
                {step.status === 'completed' ? <CheckCircle2 size={20} /> : step.id}
              </div>
              <span className={cn(
                "text-[10px] font-bold uppercase tracking-widest",
                step.status === 'pending' ? "text-itu-cyan/20" : "text-itu-cyan"
              )}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Document Upload */}
        <Card title="Document Submission" subtitle="Upload required identification and certificates">
          <div className="space-y-4 mt-4">
            {[
              { name: 'ID / Passport', status: 'Uploaded', date: '2023-09-20' },
              { name: 'High School Diploma', status: 'Pending', date: '-' },
              { name: 'English Proficiency', status: 'Pending', date: '-' },
            ].map((doc, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-itu-bg/40 border border-itu-cyan/10">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-itu-cyan/40" />
                  <div>
                    <p className="text-xs font-bold text-itu-cyan-light">{doc.name}</p>
                    <p className="text-[10px] text-itu-cyan/30">{doc.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                    doc.status === 'Uploaded' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                  )}>
                    {doc.status}
                  </span>
                  {doc.status === 'Pending' && (
                    <Button variant="ghost" size="sm" className="p-1 h-auto" onClick={() => setIsUploadModalOpen(true)}>
                      <Upload size={14} />
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <Button className="w-full mt-4 gap-2" onClick={() => setIsUploadModalOpen(true)}>
              <Upload size={16} /> Upload New Document
            </Button>
          </div>
        </Card>

        {/* Exam Section */}
        <Card title="Entrance Examination" subtitle="Test your logic and basic programming knowledge">
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-itu-cyan/10 flex items-center justify-center text-itu-cyan animate-pulse">
              <ClipboardCheck size={40} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-itu-cyan-light">
                {initialFaculty ? `${initialFaculty} Entrance Exam` : 'Logical Reasoning & Math'}
              </h4>
              <p className="text-xs text-itu-cyan/40 mt-2 max-w-[250px] mx-auto">
                The exam consists of 30 questions. You have 60 minutes to complete it.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-itu-cyan/60">
              <div className="flex items-center gap-1">
                <Clock size={14} /> 60m
              </div>
              <div className="flex items-center gap-1">
                <FileText size={14} /> 30 Qs
              </div>
            </div>
            <Button glow className="w-full gap-2 py-4 text-lg" onClick={() => setIsExamModalOpen(true)}>
              <Play size={20} /> Start Exam
            </Button>
          </div>
        </Card>
      </div>

      {/* Notifications */}
      <Card title="Recent Updates">
        <div className="space-y-4 mt-4">
          {[
            { title: 'Documents Verified', time: '2 hours ago', text: 'Your ID document has been successfully verified by the admissions team.' },
            { title: 'Exam Schedule', time: '1 day ago', text: 'You are now eligible to take the entrance exam. Please complete it before Oct 10.' },
          ].map((note, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-lg bg-itu-bg/20 border-l-2 border-itu-cyan">
              <div className="p-2 rounded bg-itu-cyan/10 text-itu-cyan h-fit">
                <Bell size={16} />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h5 className="text-xs font-bold text-itu-cyan-light">{note.title}</h5>
                  <span className="text-[10px] text-itu-cyan/30">{note.time}</span>
                </div>
                <p className="text-[11px] text-itu-cyan/60 leading-relaxed">{note.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Modals */}
      <Modal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} title="Upload Document">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Document Type</label>
            <select className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all appearance-none text-itu-cyan-light">
              <option>High School Diploma</option>
              <option>English Proficiency Certificate</option>
              <option>Birth Certificate</option>
              <option>Other</option>
            </select>
          </div>
          <div className="border-2 border-dashed border-itu-cyan/20 rounded-xl p-12 text-center hover:border-itu-cyan/50 transition-all cursor-pointer group">
            <Upload className="mx-auto text-itu-cyan/20 group-hover:text-itu-cyan transition-colors mb-4" size={48} />
            <p className="text-sm text-itu-cyan-light font-bold">Drop file here or click to browse</p>
            <p className="text-[10px] text-itu-cyan/40 mt-2">PDF, JPG, PNG (Max 5MB)</p>
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
            <Button glow className="flex-1">Upload File</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isExamModalOpen} onClose={() => !examStarted && !examFinished && setIsExamModalOpen(false)} title={examFinished ? "Exam Results" : examStarted ? "Entrance Exam In Progress" : "Entrance Exam Readiness"}>
        {examFinished ? (
          <div className="space-y-6 text-center">
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4",
              score >= 70 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
            )}>
              {score >= 70 ? <CheckCircle2 size={40} /> : <AlertCircle size={40} />}
            </div>
            <div>
              <h4 className="text-xl font-bold text-itu-cyan-light">
                {score >= 70 ? "CONGRATULATIONS!" : "EXAM NOT PASSED"}
              </h4>
              <p className="text-sm text-itu-cyan/60 mt-2">
                Your score: <span className="text-itu-cyan font-bold">{score.toFixed(0)}%</span>
              </p>
              {score >= 70 ? (
                <p className="text-xs text-itu-cyan/40 mt-4 leading-relaxed">
                  You have successfully passed the {initialFaculty} entrance exam. An official acceptance confirmation has been sent to your registered email address.
                </p>
              ) : (
                <p className="text-xs text-itu-cyan/40 mt-4 leading-relaxed">
                  Unfortunately, you did not reach the passing score of 70%. You can attempt the exam again in 24 hours.
                </p>
              )}
            </div>

            {score >= 70 && (
              <div className="p-6 rounded-xl bg-itu-bg/40 border border-itu-cyan/10 space-y-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="p-2 rounded bg-emerald-500/10 text-emerald-500">
                    <Bell size={16} />
                  </div>
                  <p className="text-[10px] text-itu-cyan/60">
                    <span className="font-bold text-emerald-500">Email Sent:</span> Acceptance confirmation sent to your inbox.
                  </p>
                </div>
                <Button 
                  glow 
                  className="w-full gap-2" 
                  onClick={() => setShowCertificate(true)}
                >
                  <FileText size={18} /> View Certificate of Completion
                </Button>
              </div>
            )}

            <Button variant="outline" className="w-full" onClick={() => setIsExamModalOpen(false)}>
              Close Terminal
            </Button>
          </div>
        ) : !examStarted ? (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 rounded-full bg-itu-cyan/10 flex items-center justify-center text-itu-cyan mx-auto mb-4">
              <AlertCircle size={40} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-itu-cyan-light">
                Ready to begin your {initialFaculty || ''} exam?
              </h4>
              <p className="text-xs text-itu-cyan/40 mt-2 max-w-sm mx-auto leading-relaxed">
                Once you start the exam, the timer cannot be paused. Ensure you have a stable internet connection and a quiet environment.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-itu-bg/40 border border-itu-cyan/10 text-left space-y-3">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-itu-cyan/60">Duration</span>
                <span className="text-itu-cyan font-bold">60 Minutes</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-itu-cyan/60">Questions</span>
                <span className="text-itu-cyan font-bold">{questions.length} Multiple Choice</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-itu-cyan/60">Passing Score</span>
                <span className="text-itu-cyan font-bold">70%</span>
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" className="flex-1" onClick={() => setIsExamModalOpen(false)}>Not Now</Button>
              <Button glow className="flex-1" onClick={() => setExamStarted(true)}>Start Timer</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-between items-center p-4 bg-itu-bg/60 border border-itu-cyan/20 rounded-xl">
              <div className="flex items-center gap-2 text-itu-cyan">
                <Timer size={20} />
                <span className="text-xl font-mono font-bold">{formatTime(timeLeft)}</span>
              </div>
              <div className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">
                Question <span className="text-itu-cyan font-bold">{currentQuestion + 1} / {questions.length}</span>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold text-itu-cyan-light leading-snug">
                {questions[currentQuestion].q}
              </h4>
              <div className="space-y-3">
                {questions[currentQuestion].options.map((opt, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleAnswer(i)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all group",
                      answers[currentQuestion] === i 
                        ? "border-itu-cyan bg-itu-cyan/10" 
                        : "border-itu-cyan/10 bg-itu-bg/40 hover:border-itu-cyan/50 hover:bg-itu-cyan/5"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-6 h-6 rounded-full border flex items-center justify-center text-[10px] transition-colors",
                        answers[currentQuestion] === i ? "border-itu-cyan bg-itu-cyan text-itu-bg" : "border-itu-cyan/20 group-hover:border-itu-cyan"
                      )}>
                        {String.fromCharCode(65 + i)}
                      </div>
                      <span className={cn(
                        "text-sm transition-colors",
                        answers[currentQuestion] === i ? "text-itu-cyan font-bold" : "text-itu-cyan/80 group-hover:text-itu-cyan"
                      )}>{opt}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-4">
              <Button 
                variant="outline" 
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion(prev => prev - 1)}
              >
                Previous
              </Button>
              <Button 
                glow 
                className="gap-2"
                disabled={answers[currentQuestion] === undefined}
                onClick={handleNext}
              >
                {currentQuestion === questions.length - 1 ? "Finish Exam" : "Next Question"} <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Certificate Modal */}
      <Modal isOpen={showCertificate} onClose={() => setShowCertificate(false)} title="Certificate of Completion">
        <div className="p-8 bg-white text-gray-900 rounded-lg border-8 border-double border-itu-cyan/20 relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <ClipboardCheck size={400} />
          </div>
          
          <div className="relative z-10 text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-serif font-bold text-itu-bg tracking-tighter">ITU UNIVERSITY</h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-itu-bg/60">Certificate of Academic Achievement</p>
            </div>
            
            <div className="h-px bg-itu-bg/10 w-32 mx-auto" />
            
            <div className="space-y-4">
              <p className="text-sm italic font-serif">This is to certify that</p>
              <h3 className="text-3xl font-bold border-b-2 border-itu-bg/20 inline-block px-8 pb-2">{user.name.toUpperCase()}</h3>
              <p className="text-sm italic font-serif">has successfully completed the entrance examination for the faculty of</p>
              <h4 className="text-xl font-bold text-itu-bg">{initialFaculty?.toUpperCase()}</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-12 pt-8">
              <div className="space-y-2">
                <div className="h-px bg-itu-bg/40 w-full" />
                <p className="text-[8px] uppercase tracking-widest font-bold">Dean of Admissions</p>
              </div>
              <div className="space-y-2">
                <div className="h-px bg-itu-bg/40 w-full" />
                <p className="text-[8px] uppercase tracking-widest font-bold">Date of Issue: {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => setShowCertificate(false)}>Close</Button>
          <Button glow className="flex-1 gap-2">
            <Upload size={16} /> Download PDF
          </Button>
        </div>
      </Modal>
    </div>
  );
};
