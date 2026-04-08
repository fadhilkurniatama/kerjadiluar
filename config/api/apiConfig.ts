import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const { signOut } = await import('next-auth/react');
      signOut({ callbackUrl: '/auth/login' });
    }
    return Promise.reject(error);
  }
);

export { api };
