export const apiQuestions: Question[] = [
  {
    id: '7fa60683-ce1b-4777-bc6c-d8779f72ce28',
    question: 'Instruktur menerangkan konsep pada modul dengan jelas',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: 'b0e95b0d-fbbe-45e7-978a-1d82bf1a489a',
    question: 'Alur penjelasan instruktur runut dan mudah dipahami',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: 'd0fe54ed-ff2a-4c19-8b3d-f68f7687dfc0',
    question: 'Instruktur memberikan contoh praktis nyata yang mudah dipahami',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: '56e5bcc1-483b-4cfb-ba64-c7804c22ccde',
    question:
      'Instruktur menyampaikan materi dengan detail, didukung gambar, video dan animasi yang tepat',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: '5ce09560-030a-4367-8a34-b799d384012b',
    question: 'Kualitas Materi Ajar',
    type: 'SCORE',
    answers: 1,
  },
  {
    id: 'cfe19978-2918-45bd-9ae5-7d8dd0c037e3',
    question: 'Kualitas Pengajar',
    type: 'SCORE',
    answers: 1,
  },
];

interface Question {
  id: string;
  question: string;
  type: 'OPTION' | 'SCORE' | 'ESSAY';
  answers: number;
  options?: Option[];
}

interface Option {
  value: string;
  label: string;
}
