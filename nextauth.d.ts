// nextauth.d.ts
import { DefaultUser } from 'next-auth';

type Token = {
  access_token: string | unknown;
  refresh_token: string | unknown;
};

interface IUser extends DefaultUser {
  token?: Token;
  role?: string;
  stepSaatIni?: number;
}
declare module 'next-auth' {
  type User = IUser;
  interface Session {
    user?: User;
  }
}
