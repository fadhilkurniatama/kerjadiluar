import { MOCK_SERTIFIKAT } from './constant';
import { TSertifikat, TSertifikatTipe } from './type.d';

const delay = () => new Promise((res) => setTimeout(res, 500));

export async function getSertifikat(tipe?: TSertifikatTipe): Promise<TSertifikat[]> {
  await delay();
  return tipe ? MOCK_SERTIFIKAT.filter((s) => s.tipe === tipe) : MOCK_SERTIFIKAT;
}
