import { Laptop, PenTool, TrendingUp } from 'lucide-react';
import Card1 from './assets/card-1.png';
import Card2 from './assets/card-2.png';
import Card3 from './assets/card-3.png';

export const ContentCardFaculty = [
  {
    icon: TrendingUp,
    title: 'Bisnis',
    src: Card1,
    major: ['Pembiayaan dan Optimalisasi Bisnis', 'Bisnis Keberlanjutan'],
  },
  {
    icon: PenTool,
    title: 'Desain',
    src: Card2,
    major: ['Desain Digital'],
  },
  {
    icon: Laptop,
    title: 'Teknologi Digital',
    src: Card3,
    major: [
      'Teknologi BlockChain, AI & Data Science',
      'Teknologi Virtual Reality & Game',
      'Teknologi Internet of Things & Cyber Security',
    ],
  },
];
