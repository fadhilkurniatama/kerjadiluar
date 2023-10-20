import { TAccPengajuanAdmResponse, TPengajuanAdmResponse, TPengajuanDataDiriAdmResponse } from '../../../types/pengajuan/administrasi/type';
import { api } from '../../../config/apiConfig';

export const pengajuanAdmGetRequest =
  async (): Promise<TPengajuanAdmResponse> => {
    const { data } = await api.get('v1/admin/administrations');
    return data;
  };

  export const accPengjuanAdm = async (
  id : string | number
): Promise<TAccPengajuanAdmResponse> => {
  const { data } = await api.put(`v1/admin/acc-student/${id}`);
  console.log(data)
  return data;
};

export const pengajuanAdmDataDiriGetRequest =
  async (id: string): Promise<TPengajuanDataDiriAdmResponse> => {
    const { data } = await api.get(`v1/admin/administrations/${id}`);
    return data;
  };
