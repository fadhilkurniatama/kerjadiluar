import { api } from '@/config/api/apiConfig';
import { TKontrakInfo, TChecklistKepulangan, TExitInterviewQuestion, TExitInterviewForm } from './type.d';

export async function getKontrakInfo(): Promise<TKontrakInfo> {
  const res = await api.get('/repatriasi');
  return res.data.data;
}

export async function getChecklistKepulangan(): Promise<TChecklistKepulangan[]> {
  const res = await api.get('/repatriasi');
  return res.data.data?.checklist ?? [];
}

export async function getExitInterviewQuestions(): Promise<TExitInterviewQuestion[]> {
  const res = await api.get('/repatriasi');
  return res.data.data?.exitInterviewQuestions ?? [];
}

export async function submitExitInterview(form: TExitInterviewForm): Promise<void> {
  await api.post('/repatriasi', form);
}
