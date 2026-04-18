import { MOCK_CV, MOCK_PORTOFOLIO } from './constant';
import { TCvFile, TPortofolio, TPortofolioForm } from './type.d';

let portofolioData = [...MOCK_PORTOFOLIO];

function delay() {
  return new Promise((res) => setTimeout(res, 500));
}

export async function getCv(): Promise<TCvFile | null> {
  await delay();
  return MOCK_CV;
}

export async function getPortofolio(): Promise<TPortofolio[]> {
  await delay();
  return [...portofolioData];
}

export async function addPortofolio(form: TPortofolioForm): Promise<TPortofolio> {
  await delay();
  const item = { id: `p-${Date.now()}`, ...form };
  portofolioData.push(item);
  return item;
}

export async function deletePortofolio(id: string): Promise<void> {
  await delay();
  portofolioData = portofolioData.filter((p) => p.id !== id);
}
