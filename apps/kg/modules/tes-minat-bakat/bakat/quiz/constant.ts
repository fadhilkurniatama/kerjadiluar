import { TQuizScoreItem } from '@kampus-gratis/apps/kg/types/quiz';

export const TryOutBreadcrumb = [
  {
    name: 'Beranda',
    link: '/Beranda',
  },
  {
    name: 'Try Out',
    link: '/try-out',
  },
];

// data statis / dummy untuk try out
export const dummyDataMyStudy = [
  {
    id: '1',
    subject_code: 'IPA101',
    name: 'Ilmu Pengetahuan Alam',
    category: 'Mata Pelajaran',
    thumbnail: '/images/try-out/ipa.jpg',
    teacher_name: 'Bu Siti Aminah',
    credit: 3,
    subject_semester: 1,
    current_session: 6,
    student_count: 45,
    session_count: 10,
    progress_percentage: 60, // Sedang berjalan
  },
  {
    id: '2',
    subject_code: 'IPS102',
    name: 'Ilmu Pengetahuan Sosial',
    category: 'Mata Pelajaran',
    thumbnail: '/images/try-out/ips.png',
    teacher_name: 'Pak Budi Santoso',
    credit: 4,
    subject_semester: 1,
    current_session: 7,
    student_count: 40,
    session_count: 10,
    progress_percentage: 70, // Sedang berjalan
  },
  {
    id: '3',
    subject_code: 'BIND103',
    name: 'Bahasa Indonesia',
    category: 'Mata Pelajaran',
    thumbnail: '/images/try-out/bahasa-indonesia.png',
    teacher_name: 'Bu Rina Wati',
    credit: 3,
    subject_semester: 2,
    current_session: 10,
    student_count: 35,
    session_count: 10,
    progress_percentage: 100, // Selesai
  },
  {
    id: '4',
    subject_code: 'BING104',
    name: 'Bahasa Inggris',
    category: 'Mata Pelajaran',
    thumbnail: '/images/try-out/bahasa-inggris.png',
    teacher_name: 'Pak Adi Udin',
    credit: 3,
    subject_semester: 2,
    current_session: 10,
    student_count: 30,
    session_count: 10,
    progress_percentage: 100, // Selesai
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
