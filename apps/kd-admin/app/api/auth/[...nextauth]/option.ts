import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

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
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials): Promise<any> {
        const email = credentials?.email?.trim();
        const password = credentials?.password;

        if (!email || !password) {
          throw new Error('Email dan password harus diisi');
        }

        // Mock auth — always check mock accounts first
        const mockUser = MOCK_ADMINS.find(
          (u) => u.email === email && u.password === password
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

        // TODO: Enable real API login when backend is ready
        // const { loginRequest } = await import('../../../../hooks/auth/request');
        // const data = await loginRequest({ email, password, role: 'ADMIN' });
        // return data;

        throw new Error('Email atau password salah');
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      return !!user;
    },
    async jwt({ token, user, account }) {
      if (account?.provider === 'login' && user) {
        token.access_token = (user as any).data?.access_token;
        token.refresh_token = (user as any).data?.refresh_token;
        token.role = (user as any).role || 'admin';
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      session = {
        expires: token?.expires as string,
        user: {
          id: token?.sub || 'mock-id',
          name: token.name,
          email: token.email,
          role: token.role as string,
          token: {
            access_token: token?.access_token,
            refresh_token: token?.refresh_token,
          },
        },
      };
      return session;
    },
  },
};
