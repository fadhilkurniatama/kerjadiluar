import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase';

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

        const { data: user, error } = await supabaseAdmin
          .from('users')
          .select('id, full_name, email, password, role')
          .eq('email', email.toLowerCase())
          .single();

        if (error || !user) {
          throw new Error('Email atau password salah');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
          throw new Error('Email atau password salah');
        }

        const { data: lastStep } = await supabaseAdmin
          .from('pipeline_history')
          .select('step')
          .eq('user_id', user.id)
          .eq('status', 'completed')
          .order('step', { ascending: false })
          .limit(1)
          .single();

        return {
          id: user.id,
          name: user.full_name,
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
