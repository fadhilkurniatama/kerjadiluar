import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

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

        const user = await prisma.user.findUnique({
          where: { email },
          select: { id: true, fullName: true, email: true, password: true, role: true },
        });

        if (!user) {
          throw new Error('Email atau password salah');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
          throw new Error('Email atau password salah');
        }

        const lastStep = await prisma.pipelineHistory.findFirst({
          where: { userId: user.id, status: 'completed' },
          orderBy: { step: 'desc' },
          select: { step: true },
        });

        return {
          id: user.id,
          name: user.fullName,
          email: user.email,
          role: user.role,
          stepSaatIni: lastStep ? lastStep.step + 1 : 1,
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
        token.stepSaatIni = (user as any).stepSaatIni;
      }
      return token;
    },
    async session({ session, token }) {
      session = {
        expires: session.expires,
        user: {
          id: token?.sub || '',
          name: token.name,
          email: token.email,
          role: token.role as string,
          stepSaatIni: token.stepSaatIni as number,
        },
      };
      return session;
    },
  },
};
