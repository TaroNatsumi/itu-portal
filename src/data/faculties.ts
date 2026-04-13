import React from 'react';
import { 
  Cpu, 
  FlaskConical, 
  Palette, 
  Briefcase, 
  Shield, 
  Globe, 
  Zap, 
  Database 
} from 'lucide-react';

export interface Faculty {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  curriculum: {
    year: number;
    subjects: string[];
  }[];
  color: string;
}

export const FACULTIES: Faculty[] = [
  {
    id: 'tech',
    title: 'Artificial Intelligence & Computing',
    icon: React.createElement(Cpu),
    color: 'text-itu-cyan',
    description: 'The Faculty of AI & Computing is at the forefront of the digital revolution. We don\'t just teach coding; we teach the architecture of thought. Our students build autonomous systems, neural networks, and quantum algorithms that will define the next century of human progress.',
    curriculum: [
      {
        year: 1,
        subjects: ['Foundations of Algorithmic Thinking', 'Discrete Mathematics for AI', 'Neural Network Basics', 'Ethics in Autonomous Systems']
      },
      {
        year: 2,
        subjects: ['Deep Learning Architectures', 'Natural Language Processing', 'Computer Vision', 'Reinforcement Learning']
      },
      {
        year: 3,
        subjects: ['Quantum Computing Algorithms', 'Edge AI & IoT', 'Distributed Systems', 'Capstone: Autonomous Agent Development']
      }
    ]
  },
  {
    id: 'science',
    title: 'Biotechnology & Synthetic Sciences',
    icon: React.createElement(FlaskConical),
    color: 'text-rose-400',
    description: 'Merging biology with engineering, this faculty explores the frontier of life itself. From CRISPR gene editing to synthetic organ growth, we prepare scientists to solve global health crises and extend the boundaries of human longevity.',
    curriculum: [
      {
        year: 1,
        subjects: ['Molecular Biology Fundamentals', 'Organic Chemistry for Engineers', 'Bio-informatics I', 'Lab Safety & Protocol']
      },
      {
        year: 2,
        subjects: ['Genetic Engineering (CRISPR)', 'Synthetic Biology Architectures', 'Metabolic Engineering', 'Bioprocess Design']
      },
      {
        year: 3,
        subjects: ['Neuro-technology & Brain Interfaces', 'Regenerative Medicine', 'Bio-ethics & Global Policy', 'Capstone: Synthetic Organism Design']
      }
    ]
  },
  {
    id: 'arts',
    title: 'Digital Arts & Immersive Media',
    icon: React.createElement(Palette),
    color: 'text-amber-400',
    description: 'Where creativity meets computation. This faculty redefines what it means to be an artist in the age of AI. We focus on generative design, VR/AR environments, and interactive storytelling that blurs the line between the physical and digital worlds.',
    curriculum: [
      {
        year: 1,
        subjects: ['History of Digital Aesthetics', 'Creative Coding Foundations', '3D Modeling & Sculpting', 'Color Theory in Digital Space']
      },
      {
        year: 2,
        subjects: ['Generative Art Systems', 'Immersive Environment Design (VR/AR)', 'Sound Design for Digital Media', 'Interactive Narrative']
      },
      {
        year: 3,
        subjects: ['AI-Assisted Content Creation', 'Holographic Display Tech', 'Digital Curation', 'Capstone: Immersive Exhibition']
      }
    ]
  },
  {
    id: 'business',
    title: 'Global Business & Algorithmic Economics',
    icon: React.createElement(Briefcase),
    color: 'text-emerald-400',
    description: 'Traditional business is dead. We teach the economics of the future: blockchain governance, algorithmic trading, and decentralized finance. Our graduates are equipped to lead organizations in a hyper-connected, automated global market.',
    curriculum: [
      {
        year: 1,
        subjects: ['Microeconomics of Digital Markets', 'Blockchain Fundamentals', 'Data-Driven Decision Making', 'Global Trade Policy']
      },
      {
        year: 2,
        subjects: ['Decentralized Finance (DeFi)', 'Algorithmic Trading Strategies', 'Platform Governance', 'Digital Marketing Analytics']
      },
      {
        year: 3,
        subjects: ['AI in Strategic Management', 'Venture Capital in Tech', 'Sustainable Global Growth', 'Capstone: DAO Launch & Management']
      }
    ]
  },
  {
    id: 'cyber',
    title: 'Cybersecurity & Information Warfare',
    icon: React.createElement(Shield),
    color: 'text-itu-blue',
    description: 'In a world of constant digital threats, we train the guardians of the network. This faculty covers everything from offensive security to defensive infrastructure, preparing students for the high-stakes world of national and corporate security.',
    curriculum: [
      {
        year: 1,
        subjects: ['Network Security Protocols', 'Introduction to Cryptography', 'Linux Systems Administration', 'Cyber Law & Ethics']
      },
      {
        year: 2,
        subjects: ['Ethical Hacking & Penetration Testing', 'Incident Response & Recovery', 'Cloud Security Architecture', 'Malware Analysis']
      },
      {
        year: 3,
        subjects: ['Advanced Threat Intelligence', 'Cryptographic Engineering', 'National Security Policy', 'Capstone: Red Team/Blue Team Simulation']
      }
    ]
  },
  {
    id: 'data',
    title: 'Data Science & Predictive Analytics',
    icon: React.createElement(Database),
    color: 'text-amber-400',
    description: 'Data is the new oil. In this faculty, we teach students how to extract, clean, and analyze massive datasets to predict future trends. From climate modeling to consumer behavior, our data scientists are the architects of foresight.',
    curriculum: [
      {
        year: 1,
        subjects: ['Statistical Inference', 'Python for Data Science', 'Data Visualization Principles', 'Linear Algebra']
      },
      {
        year: 2,
        subjects: ['Big Data Engineering', 'Machine Learning for Data Science', 'Time Series Analysis', 'Database Management Systems']
      },
      {
        year: 3,
        subjects: ['Deep Learning for Analytics', 'Natural Language Processing', 'Data Privacy & Ethics', 'Capstone: Predictive Modeling Project']
      }
    ]
  },
  {
    id: 'energy',
    title: 'Sustainable Energy & Quantum Power',
    icon: React.createElement(Zap),
    color: 'text-yellow-400',
    description: 'The future of humanity depends on clean, infinite energy. This faculty explores the intersection of quantum physics and renewable energy. Students work on next-generation solar cells, fusion energy simulations, and smart grid architectures.',
    curriculum: [
      {
        year: 1,
        subjects: ['Quantum Mechanics Foundations', 'Thermodynamics', 'Renewable Energy Systems', 'Electromagnetism']
      },
      {
        year: 2,
        subjects: ['Photovoltaic Engineering', 'Nuclear Fusion Basics', 'Energy Storage Technology', 'Smart Grid Design']
      },
      {
        year: 3,
        subjects: ['Quantum Power Distribution', 'Environmental Impact Analysis', 'Energy Policy & Economics', 'Capstone: Sustainable Power Solution']
      }
    ]
  }
];
