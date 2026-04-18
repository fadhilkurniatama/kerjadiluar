import { MOCK_KONTRAK_INFO, MOCK_CHECKLIST_KEPULANGAN, EXIT_INTERVIEW_QUESTIONS } from './constant';
import { TKontrakInfo, TChecklistKepulangan, TExitInterviewQuestion, TExitInterviewForm } from './type.d';

const delay = () => new Promise((res) => setTimeout(res, 500));

export async function getKontrakInfo(): Promise<TKontrakInfo> {
  await delay();
  return MOCK_KONTRAK_INFO;
}

export async function getChecklistKepulangan(): Promise<TChecklistKepulangan[]> {
  await delay();
  return [...MOCK_CHECKLIST_KEPULANGAN];
}

export async function getExitInterviewQuestions(): Promise<TExitInterviewQuestion[]> {
  await delay();
  return EXIT_INTERVIEW_QUESTIONS;
}

export async function submitExitInterview(form: TExitInterviewForm): Promise<void> {
  await delay();
}
