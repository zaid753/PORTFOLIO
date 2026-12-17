import { Project } from '../types';
import opsechoCover from '../assets/images/opsecho_cover_1797521214755.jpg';

export const projects: Project[] = [
  {
    id: 'stockpilot',
    title: 'StockPilot',
    description: 'AI-powered voice-based inventory system with smart invoice scanning and sales analytics dashboards.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI/ML', 'Tailwind CSS'],
    github: 'https://github.com/zaid753/StockPilot',
    link: 'https://stock-pilot-dusky.vercel.app/',
    category: 'FullStack',
    accent: '#3B82F6',
    tag: 'AI-Powered',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pulsetalk',
    title: 'PulseTalk',
    description: 'AI telehealth platform for rural India with voice-based symptom triage and real-time teleconsultation.',
    tech: ['React.js', 'Node.js', 'Express.js', 'Firebase', 'Dialogflow', 'OpenAI API', 'WebRTC', 'Tailwind CSS'],
    github: 'https://github.com/zaid753/Pulsetalk',
    link: 'https://pulsetalk-psi.vercel.app/',
    category: 'FullStack',
    accent: '#10B981',
    tag: '🏆 Hackathon Winner',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'globetrekker',
    title: 'GlobeTrekker',
    description: 'AI-powered travel planner generating personalized itineraries from natural language input.',
    tech: ['TypeScript', 'React', 'Vite', 'Google Gemini API', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com/zaid753/GlobeTrekker',
    link: 'https://globe-trekker-ten.vercel.app/',
    category: 'Travel',
    accent: '#F59E0B',
    tag: 'AI-Powered',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'speciq',
    title: 'SpecIQ',
    description: 'AI-powered application designed to analyze and extract insights from complex specifications.',
    tech: ['React', 'Node.js', 'AI/ML', 'Tailwind CSS'],
    github: 'https://github.com/zaid753/SpecIQ/tree/main',
    link: 'https://spec-iq-beryl.vercel.app/',
    category: 'FullStack',
    accent: '#8B5CF6',
    tag: 'AI-Powered',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'nyayasarathi',
    title: 'NyayaSarathi',
    description: 'LegalTech platform translating complex legal queries into plain-language guidance using Gemini API.',
    tech: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'Google Gemini API', 'Vercel'],
    github: 'https://github.com/zaid753/NyayaSarathi',
    link: 'https://nyaya-sarathi-2-0.vercel.app/',
    category: 'LegalTech',
    accent: '#6366F1',
    tag: 'LegalTech',
    image: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'opsecho',
    title: 'OpsECHO',
    description: 'Voice-native AI Incident Commander powered by Agora RTC and Gemini Multimodal Live API for real-time incident response.',
    tech: ['React', 'Node.js', 'Express.js', 'Gemini API', 'Agora RTC', 'Socket.io', 'Tailwind CSS'],
    github: 'https://github.com/zaid753/OpsEcho',
    link: 'https://opsecho-1-main.vercel.app/',
    category: 'AI/ML',
    accent: '#2563EB',
    tag: 'AI-Powered',
    image: opsechoCover
  }
];
