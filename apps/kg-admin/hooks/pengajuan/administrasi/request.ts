// import { TLeaderboardResponse } from '../../../types/leaderboard';
import { TAccPengajuanAdmResponse, TPengajuanAdmResponse } from '../../../types/pengajuan/administrasi/type';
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
