import {
  TAlreadyReturnQuiz,
  TQuizQuestionsAnswers,
  TQuizRequestSubmit,
} from '../../types/quiz';
import { atom } from 'recoil';

export const quizQuestionState = atom<Array<TQuizQuestionsAnswers>>({
  key: 'quiz-question-state',
  default: [
    {
      id: '',
      question: '',
      answers: [
        {
          id: '',
          answer: '',
        },
      ],
    },
  ],
});

export const quizRequestSubmitState = atom<Array<TQuizRequestSubmit>>({
  key: 'quiz-request-submit-state',
  default: [],
});

export const currentQuizNumberState = atom({
  key: 'currentQuizNumberState',
  default: 1,
});

export const alreadyReturnQuizState = atom<TAlreadyReturnQuiz>({
  key: 'quiz-already-return-state',
  default: {
    status: true,
  },
});
