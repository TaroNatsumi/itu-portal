import React from 'react';
import { motion } from 'motion/react';
import { 
  Terminal, 
  Globe, 
  Cpu, 
  FlaskConical, 
  Palette, 
  Briefcase, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Button } from '../components/UI/Button';

interface HomePageProps {
  onApply: () => void;
  onExploreFaculties: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onApply, onExploreFaculties }) => {
  return (
    <div className="min-h-screen bg-itu-bg text-itu-cyan-light selection:bg-itu-cyan selection:text-itu-bg">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden border-b border-itu-cyan/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-itu-cyan/5 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-itu-blue/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-itu-cyan/10 border border-itu-cyan/20 text-[10px] uppercase tracking-[0.2em] text-itu-cyan mb-8">
              <Globe size={12} />
              <span>Global Multidisciplinary Excellence</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 leading-none">
              BEYOND <span className="text-itu-cyan">CODE.</span><br />
              BEYOND <span className="text-itu-blue">LIMITS.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-itu-cyan/60 mb-10 font-light">
              ITU is a next-generation multidisciplinary university. From Advanced Computing to Digital Arts, 
              Biotechnology to Global Business — we forge the leaders of the synthetic future.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button glow size="lg" className="px-10 py-6 text-lg tracking-widest group" onClick={onApply}>
                APPLY FOR STUDY
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-10 py-6 text-lg tracking-widest"
                onClick={onExploreFaculties}
              >
                EXPLORE FACULTIES
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-itu-cyan/20">
          <div className="w-px h-12 bg-gradient-to-b from-itu-cyan to-transparent" />
        </div>
      </section>

      {/* Multidisciplinary Sections */}
      <section className="py-32 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { 
              icon: <Cpu className="text-itu-cyan" />, 
              title: "Technology", 
              desc: "AI, Quantum Computing, and Cybersecurity modules designed for the 2030 landscape." 
            },
            { 
              icon: <FlaskConical className="text-rose-400" />, 
              title: "Sciences", 
              desc: "Bio-engineering and Synthetic Chemistry labs accessible via neural-link simulation." 
            },
            { 
              icon: <Palette className="text-amber-400" />, 
              title: "Digital Arts", 
              desc: "Redefining aesthetics through Generative Design and Immersive Media environments." 
            },
            { 
              icon: <Briefcase className="text-emerald-400" />, 
              title: "Business", 
              desc: "Algorithmic Economics and Decentralized Governance for the new global order." 
            }
          ].map((faculty, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 border-itu-cyan/10 hover:border-itu-cyan/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-itu-bg border border-itu-cyan/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {faculty.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight">{faculty.title}</h3>
              <p className="text-sm text-itu-cyan/40 leading-relaxed">
                {faculty.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 border-t border-itu-cyan/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-itu-cyan/5 opacity-20" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
            READY TO INITIALIZE YOUR FUTURE?
          </h2>
          <p className="max-w-xl mx-auto text-itu-cyan/40 mb-12 uppercase tracking-widest text-xs">
            Applications for the Fall 2026 cycle are now open. Join a community of 50,000+ digital pioneers.
          </p>
          <Button glow size="lg" className="px-12 py-8 text-xl font-bold tracking-[0.2em]" onClick={onApply}>
            START APPLICATION PROCESS
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-itu-cyan/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Terminal className="text-itu-cyan" />
            <span className="font-bold tracking-tighter text-lg">ITU UNIVERSITY</span>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-itu-cyan/30">
            <a href="#" className="hover:text-itu-cyan transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-itu-cyan transition-colors">Network Status</a>
            <a href="#" className="hover:text-itu-cyan transition-colors">Contact Node</a>
          </div>
          <p className="text-[10px] text-itu-cyan/20 font-mono">
            © 2026 ITU_SYSTEMS_GLOBAL. ALL_RIGHTS_RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
};
