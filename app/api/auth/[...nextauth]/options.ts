import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

// Mock accounts for development (no backend needed)
const MOCK_USERS = [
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
  {
    email: 'user@kerjadiluar.id',
    password: 'user123',
    name: 'Peserta Demo',
    role: 'user',
  },
];

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/auth/login',
  },
  session: {
    maxAge: 3 * 24 * 60 * 60,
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

        const user = MOCK_USERS.find(
          (u) => u.email === email && u.password === password
        );

        if (!user) {
          throw new Error('Email atau password salah');
        }

        return {
          id: user.email,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      return !!user;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
        token.access_token = 'mock-access-token';
        token.refresh_token = 'mock-refresh-token';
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
