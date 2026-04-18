import { MOCK_MODUL_PEMBEKALAN, MOCK_CHECKLIST } from './constant';
import { TModulPembekalan, TChecklistItem } from './type.d';

export async function getModulPembekalan(): Promise<TModulPembekalan[]> {
  return new Promise((res) => setTimeout(() => res(MOCK_MODUL_PEMBEKALAN), 500));
}

export async function getChecklist(): Promise<TChecklistItem[]> {
  return new Promise((res) => setTimeout(() => res([...MOCK_CHECKLIST]), 500));
}
