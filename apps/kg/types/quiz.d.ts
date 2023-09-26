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
