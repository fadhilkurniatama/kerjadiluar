import { MOCK_CARA_KERJA, MOCK_SOLUSI, MOCK_FAQS } from './constant';
import { TCaraKerjaStep, TCaraKerjaForm, TSolusiItem, TSolusiForm, TFaq, TFaqForm } from './type.d';

let caraKerjaData = [...MOCK_CARA_KERJA];
let solusiData = [...MOCK_SOLUSI];
let faqData = [...MOCK_FAQS];

function delay() {
  return new Promise((res) => setTimeout(res, 500));
}

export async function getCaraKerja(): Promise<TCaraKerjaStep[]> {
  await delay();
  return [...caraKerjaData].sort((a, b) => a.order - b.order);
}

export async function createCaraKerja(form: TCaraKerjaForm): Promise<TCaraKerjaStep> {
  await delay();
  const item: TCaraKerjaStep = { id: `ck-${Date.now()}`, ...form };
  caraKerjaData.push(item);
  return item;
}

export async function updateCaraKerja(id: string, form: Partial<TCaraKerjaForm>): Promise<TCaraKerjaStep> {
  await delay();
  caraKerjaData = caraKerjaData.map((c) => (c.id === id ? { ...c, ...form } : c));
  return caraKerjaData.find((c) => c.id === id)!;
}

export async function deleteCaraKerja(id: string): Promise<void> {
  await delay();
  caraKerjaData = caraKerjaData.filter((c) => c.id !== id);
}

export async function getSolusi(): Promise<TSolusiItem[]> {
  await delay();
  return [...solusiData];
}

export async function createSolusi(form: TSolusiForm): Promise<TSolusiItem> {
  await delay();
  const item: TSolusiItem = { id: `sol-${Date.now()}`, ...form };
  solusiData.push(item);
  return item;
}

export async function updateSolusi(id: string, form: Partial<TSolusiForm>): Promise<TSolusiItem> {
  await delay();
  solusiData = solusiData.map((s) => (s.id === id ? { ...s, ...form } : s));
  return solusiData.find((s) => s.id === id)!;
}

export async function deleteSolusi(id: string): Promise<void> {
  await delay();
  solusiData = solusiData.filter((s) => s.id !== id);
}

export async function getFaqs(): Promise<TFaq[]> {
  await delay();
  return [...faqData].sort((a, b) => a.order - b.order);
}

export async function createFaq(form: TFaqForm): Promise<TFaq> {
  await delay();
  const item: TFaq = { id: `faq-${Date.now()}`, ...form };
  faqData.push(item);
  return item;
}

export async function updateFaq(id: string, form: Partial<TFaqForm>): Promise<TFaq> {
  await delay();
  faqData = faqData.map((f) => (f.id === id ? { ...f, ...form } : f));
  return faqData.find((f) => f.id === id)!;
}

export async function deleteFaq(id: string): Promise<void> {
  await delay();
  faqData = faqData.filter((f) => f.id !== id);
}
