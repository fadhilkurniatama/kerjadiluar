import {
  TForgotPasswordPayload,
  TLoginPayload,
  TLoginResponse,
  TRegisterPayload,
  TResetPasswordPayload,
} from '../../types/authentications';
import { TMetaItem } from '@/utils';
import { signOut } from 'next-auth/react';

// Register — POST /api/auth/register (Next.js API route, Prisma)
export const registerRequest = async (
  payload: TRegisterPayload
): Promise<TMetaItem> => {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw { response: { data: { message: data.error } } };
  }

  return data;
};

// Forgot password — POST /api/auth/forgot-password
export const forgotPasswordRequest = async (
  payload: TForgotPasswordPayload
): Promise<TMetaItem> => {
  const res = await fetch('/api/auth/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw { response: { data: { message: data.error } } };
  }

  return data;
};

// Reset password — POST /api/auth/reset-password
export const resetPasswordRequest = async (
  payload: TResetPasswordPayload
): Promise<TMetaItem> => {
  const res = await fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw { response: { data: { message: data.error } } };
  }

  return data;
};

// Logout
export const logoutRequest = async () => {
  signOut({ callbackUrl: '/auth/login' });
};

// Login — handled by NextAuth signIn('login', ...) directly
// No separate loginRequest needed since NextAuth handles it

// These are kept as stubs for backward compatibility but are no longer used:
export const loginRequest = async (
  payload?: TLoginPayload & { user_agent?: string }
): Promise<TLoginResponse> => {
  throw new Error('Use NextAuth signIn() instead of loginRequest');
};

export const otpVerifyRequest = async (): Promise<TMetaItem> => {
  throw new Error('OTP verification not implemented — register is direct');
};

export const otpEmailRequest = async (): Promise<TMetaItem> => {
  throw new Error('OTP email not implemented — register is direct');
};

export const forgotPasswordVerifyRequest = async (): Promise<any> => {
  throw new Error('Forgot password now uses token link, not OTP');
};
