import { TEventResponse } from '@/types/admin/leaderboard.d';

// Stub — acara-kampus is a KampusGratis remnant, not used in Kerjadiluar
export const eventGetRequest = async (): Promise<TEventResponse> => {
  return { data: [] } as unknown as TEventResponse;
};
