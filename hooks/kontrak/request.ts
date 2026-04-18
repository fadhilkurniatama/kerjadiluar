import { MOCK_KONTRAK_PROGRAM } from './constant';
import { TKontrakProgram } from './type.d';

export async function getKontrakProgram(): Promise<TKontrakProgram> {
  return new Promise((res) => setTimeout(() => res(MOCK_KONTRAK_PROGRAM), 500));
}
