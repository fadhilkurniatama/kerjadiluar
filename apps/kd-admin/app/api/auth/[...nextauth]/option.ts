import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { TLoginData } from '../../../../types';
import { loginRequest } from '../../../../hooks/auth/request';

// Mock admin accounts for development
const MOCK_ADMINS = [
  {
    email: 'admin@kerjadiluar.id',
    password: 'admin123',
    name: 'Admin Kerjadiluar',
    role: 'superadmin',
  },
  {
    email: 'staff@kerjadiluar.id',
    password: 'staff123',
    name: 'Staff Admin',
    role: 'admin',
  },
];

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/',
  },
  session: {
    maxAge: 2 * 60 * 60,
  },
  providers: [
    CredentialsProvider({
      id: 'login',
      type: 'credentials',
      credentials: {
        email: {
          label: 'Email',
          type: 'text',
        },
        password: {
          label: 'Password',
          type: 'password',
        },
      },
      async authorize(credentials): Promise<any> {
        // Mock auth for development
        const mockUser = MOCK_ADMINS.find(
          (u) =>
            u.email === credentials?.email &&
            u.password === credentials?.password
        );

        if (mockUser) {
          return {
            id: mockUser.email,
            name: mockUser.name,
            email: mockUser.email,
            role: mockUser.role,
            data: {
              access_token: 'mock-access-token',
              refresh_token: 'mock-refresh-token',
            },
          };
        }

        // Fallback to real API
        try {
          const data = await loginRequest({
            email: credentials?.email,
            password: credentials?.password,
            role: 'ADMIN',
          });

          return data;
        } catch (error: any) {
          if (error.response?.status === 422) {
            throw new Error(error.response.data.message);
          }

          throw new Error(
            typeof error.response?.data === 'string'
              ? error.response.data
              : error.response?.data?.message || 'Login gagal'
          );
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      if (user) return true;
      return false;
    },

    async jwt({ token, user, account }) {
      const currentUser = user as unknown as TLoginData;
      if (account?.provider === 'login' && currentUser) {
        token.access_token = currentUser.data.access_token;
        token.refresh_token = currentUser.data.refresh_token;
        token.role = (currentUser as any).role || 'admin';
        currentUser.name = user.name;
        currentUser.email = user.email;
      }

      return { ...token, ...currentUser };
    },
    async session({ session, token }) {
      const jwt_token = {
        access_token: token?.access_token,
        refresh_token: token?.refresh_token,
      };
      session = {
        expires: token?.expires as string,
        user: {
          id: token?.sub || 'mock-id',
          name: token.name,
          email: token.email,
          role: token.role as string,
          token: jwt_token,
        },
      };
      return session;
    },
  },
};
