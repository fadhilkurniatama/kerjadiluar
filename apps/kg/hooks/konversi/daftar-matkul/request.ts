import { CONVERSIONS_SUBJECTS } from '@kampus-gratis/utils';
import { api } from '../../../config';
import { TConversionListMatkul } from '../../../types/konversi';

export const listMatkulConversionRequest =
  async (): Promise<TConversionListMatkul> => {
    const { data } = await api.get(`${CONVERSIONS_SUBJECTS}`);

    return data;
  };
