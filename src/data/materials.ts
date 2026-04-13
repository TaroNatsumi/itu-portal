import { UserRole } from '../types';

export interface Material {
  id: string;
  title: string;
  type: 'video' | 'documentation' | 'homework';
  url: string;
  faculty: string;
  date: string; // ISO date
  questions?: {
    id: number;
    question: string;
    options: string[];
    correct: number;
  }[];
}

export interface Lecture {
  id: string;
  title: string;
  faculty: string;
  instructor: string;
  startTime: string; // e.g., "18:00"
  endTime: string; // e.g., "20:00"
  isLive: boolean;
  broadcastUrl?: string;
}

export const MOCK_MATERIALS: Material[] = [
  {
    id: '1',
    title: 'Introduction to Neural Networks',
    type: 'video',
    url: 'https://www.youtube.com/embed/aircAruvnKk',
    faculty: 'Artificial Intelligence',
    date: '2026-03-12'
  },
  {
    id: '2',
    title: 'Neural Network Architecture Documentation',
    type: 'documentation',
    url: '#',
    faculty: 'Artificial Intelligence',
    date: '2026-03-12'
  },
  {
    id: '3',
    title: 'Homework: Build a Simple Perceptron',
    type: 'homework',
    url: 'https://www.youtube.com/embed/aircAruvnKk',
    faculty: 'Artificial Intelligence',
    date: '2026-03-12',
    questions: [
      {
        id: 1,
        question: "What is the primary function of an activation function in a perceptron?",
        options: ["To normalize input data", "To introduce non-linearity", "To calculate the error", "To update weights"],
        correct: 1
      },
      {
        id: 2,
        question: "In a simple perceptron, what happens if the weighted sum is less than the threshold?",
        options: ["The output is 1", "The output is 0", "The weights are doubled", "The bias is removed"],
        correct: 1
      }
    ]
  },
  {
    id: '4',
    title: 'Cybersecurity Best Practices',
    type: 'video',
    url: 'https://www.youtube.com/embed/bPVaOlJ6ln0',
    faculty: 'Cybersecurity',
    date: '2026-03-12'
  }
];

export const MOCK_LECTURES: Lecture[] = [
  {
    id: 'l1',
    title: 'Evening Deep Learning Seminar',
    faculty: 'Artificial Intelligence',
    instructor: 'Dr. Sarah Chen',
    startTime: '18:00',
    endTime: '20:00',
    isLive: true,
    broadcastUrl: 'https://www.youtube.com/embed/live_stream_id'
  }
];
