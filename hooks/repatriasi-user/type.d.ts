export type TChecklistKepulangan = {
  id: string;
  label: string;
  done: boolean;
};

export type TExitInterviewQuestion = {
  id: string;
  question: string;
};

export type TExitInterviewForm = {
  rating: number;
  answers: Record<string, string>;
};

export type TKontrakInfo = {
  perusahaan: string;
  endDate: string;
  daysLeft: number;
};
