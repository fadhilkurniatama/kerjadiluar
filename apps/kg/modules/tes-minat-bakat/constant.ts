import { TQuizScoreItem } from '../../types/quiz';

export const TesMinatBakatBreadcrumb = [
  {
    name: 'Beranda',
    link: '/beranda',
  },
  {
    name: 'Tes Minat & Bakat',
    link: '/tes-minat-bakat',
  },
];

// UNTUK QUIZ TRYOUT (SEMENTARA JADI 1)

export const quizTryoutInfoDummyData = {
  subject: {
    // name: 'OSIS',
    name: 'Try Out',
  },
  session: {
    session_no: 3,
  },
  quiz: {
    // title: 'Tes Kepemimpinan',
    title: 'Try Out',
    categoryQuiz: 'Ilmu Pengetahuan Alam',
    total_questions: 4,
    question_point: 10,
    passing_score: 4 * 10 * 0.5, // 50% dari total poin
    duration: 600, // 30 menit dalam detik
    remaining_attempts: 3,
  },
};

export const quizTryoutTakeDummyData = {
  data: {
    id: 'tryout-quiz',
    duration: 10, // Durasi dalam detik (10 menit)
    questions_answers: [
      {
        id: 'q1',
        question: 'Bagian tubuh mana yang digunakan untuk bernapas?',
        answers: [
          { id: 'a1', answer: 'Tangan', correct: false },
          { id: 'a2', answer: 'Mata', correct: false },
          { id: 'a3', answer: 'Hidung', correct: true },
          { id: 'a4', answer: 'Telinga', correct: false },
        ],
      },
      {
        id: 'q2',
        question: 'Siapa yang disebut sebagai Bapak Proklamator Indonesia?',
        answers: [
          { id: 'b1', answer: 'Soekarno', correct: true },
          { id: 'b2', answer: 'Soeharto', correct: false },
          { id: 'b3', answer: 'BJ Habibie', correct: false },
          { id: 'b4', answer: 'Gus Dur', correct: false },
        ],
      },
      {
        id: 'q3',
        question: 'Apa lawan kata dari "besar"?',
        answers: [
          { id: 'c1', answer: 'Panjang', correct: false },
          { id: 'c2', answer: 'Kecil', correct: true },
          { id: 'c3', answer: 'Lebar', correct: false },
          { id: 'c4', answer: 'Pendek', correct: false },
        ],
      },
      {
        id: 'q4',
        question: 'What is the English word for "merah"?',
        answers: [
          { id: 'd1', answer: 'Blue', correct: false },
          { id: 'd2', answer: 'Green', correct: false },
          { id: 'd3', answer: 'Red', correct: true },
          { id: 'd4', answer: 'Yellow', correct: false },
        ],
      },
    ],
  },
};

export const quizTryoutScoreDummyData: TQuizScoreItem = {
  right: 5,
  wrong: 3,
  time_elapsed: 20,
  total_question: 10,
  remaining_attempt: 2,
  score: 50, // Tambahkan score
  status: 'completed', // Tambahkan status
};
