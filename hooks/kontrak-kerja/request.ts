import { MOCK_KONTRAK_KERJA } from './constant';
import { TKontrakKerja } from './type.d';

export async function getKontrakKerja(): Promise<TKontrakKerja> {
  return new Promise((res) => setTimeout(() => res(MOCK_KONTRAK_KERJA), 500));
}
