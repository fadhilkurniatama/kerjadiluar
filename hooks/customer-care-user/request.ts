import { MOCK_TIKETS, MOCK_FAQS } from './constant';
import { TTiketUser, TTiketForm, TFaqItem } from './type.d';

let tiketData = [...MOCK_TIKETS];
const delay = () => new Promise((res) => setTimeout(res, 500));

export async function getTikets(): Promise<TTiketUser[]> {
  await delay();
  return [...tiketData].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createTiket(form: TTiketForm): Promise<TTiketUser> {
  await delay();
  const tiket: TTiketUser = { id: `t-${Date.now()}`, ...form, status: 'open', createdAt: new Date().toISOString().split('T')[0] };
  tiketData.unshift(tiket);
  return tiket;
}

export async function getFaqs(): Promise<TFaqItem[]> {
  await delay();
  return MOCK_FAQS;
}
