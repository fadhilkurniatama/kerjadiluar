import { TDashboardResponse } from '../../types';
import { api } from '../../config/api/apiConfig';
import { useDashboardData } from './hook';

export const dashboardGetRequest = async (): Promise<TDashboardResponse> => {
  const { data } = await api.get('/dashboard');
  // const {setDashboardData} = useDashboardData()
  return data;
};
