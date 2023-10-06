export type TQuizDescItem = {
  id: string;
  title: string;
  total_questions: number;
  kkm: number;
  duration: number;
  remaining_attempt: number;
  question_point: string;
};

export type TQuizDescResponse = TMetaResponseSingle<TQuizDescItem>;

export type TQuizTakeItem = {
  type: string;
  duration: number;
  questions_answers: Array<TQuizQuestionsAnswers>;
};

export type TQuizQuestionsAnswers = {
  id: string;
  question: string;
  answers: Array<{
    id: string;
    answer: string;
  }>;
};

export type TQuizTakeResponse = TMetaResponseSingle<TQuizTakeItem>;

export type TQuizRequestSubmit = {
  question: string;
  answer: string;
  help?: boolean;
};

export type TQuestionsAnswersPayloadItem = {
  question: string;
  answer: string;
};

export type TQuizSubmitPayloadReq = {
  questions_answers: TQuestionsAnswersPayloadItem[];
};

export type TQuizSubmitPayload = {
  id: string;
  req: TQuizSubmitPayloadReq;
};

export type TQuizSubmitItem = {
  right: number;
  wrong: number;
  total_question: number;
  remaining_attempt: number;
  time_elapsed: number;
  score: number;
};

export type TQuizSubmitResponse = TMetaResponseSingle<TQuizSubmitItem>;

export type TUseRemaingTimeQuiz = {
  getRemainingTime: number;
  setRemainingTime: (val: number) => void;
};

export type TQuizScoreItem = {
  right: number;
  wrong: number;
  total_question: number;
  remaining_attempt: number;
  time_elapsed: number;
  score: number;
  status: string;
};

export type TQuizScoreResponse = TMetaResponseSingle<TQuizScoreItem>;

export type DetailCardProps = {
  value: string | number;
  type: 'trueAnswer' | 'falseAnswer' | 'timeFinished' | 'totalQuestions';
  link?: string;
};

export type TQuizHistoryData = {
  id: string;
  timestamp_taken: string;
  score: number;
  correct: number;
  wrong: number;
  status: string;
  total_question: number;
  time_elapsed: number;
};

export type TQuizHistoryItem = {
  history_data: TQuizHistoryData[];
  remaining_attempt: number | string;
};

export type TQuizHistoryResponse = TMetaResponseSingle<TQuizHistoryItem>;

export type TQuizQuitPopup = {
  quizTakeId: string;
  status: boolean;
  prevPath: string;
  link: string;
};
