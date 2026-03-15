import { MOCK_DASHBOARD_DATA } from './constant';
import { TDashboardData } from './type.d';

export async function getDashboardData(): Promise<TDashboardData> {
  // TODO: Replace with real API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DASHBOARD_DATA), 500);
  });
}
