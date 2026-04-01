import { TUserDetailResponse } from '@/types/admin/profile.d';

// TODO: Replace with real API call when backend is ready
// import { api } from '@/config/api/apiConfig';
// export const profileRequest = async (): Promise<TUserDetailResponse> => {
//   const { data } = await api.get('/v1/user/profile/me');
//   return data;
// };

const MOCK_PROFILE_DATA = {
  id: 'mock-admin-id',
  email: 'admin@kerjadiluar.id',
  full_name: 'Admin Kerjadiluar',
  user_name: 'admin',
  gender: '-',
  phone_number: '-',
  avatar: '',
  email_verified_at: null as null,
  role: 'superadmin',
  created_at: '2024-01-01T00:00:00.000Z',
  updated_at: '2024-01-01T00:00:00.000Z',
};

export const profileRequest = async (
  sessionUser?: { id?: string; name?: string; email?: string; role?: string }
): Promise<TUserDetailResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        status: 'success',
        message: 'OK',
        data: {
          user: {
            ...MOCK_PROFILE_DATA,
            id: sessionUser?.id || MOCK_PROFILE_DATA.id,
            email: sessionUser?.email || MOCK_PROFILE_DATA.email,
            full_name: sessionUser?.name || MOCK_PROFILE_DATA.full_name,
            user_name: sessionUser?.email?.split('@')[0] || MOCK_PROFILE_DATA.user_name,
            role: sessionUser?.role || MOCK_PROFILE_DATA.role,
          },
        },
      });
    }, 500);
  });
};
