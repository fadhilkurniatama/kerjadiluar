'use client';

import {
  TForgotPasswordPayload,
  TForgotPasswordPopup,
  TOtpPopup,
  TRegisterPayload,
  TResetPasswordPayload,
  TusePopupForgotPass,
} from '../../types/authentications';
import { TMetaErrorResponse, TMetaItem } from '@/utils';
import { UseMutationResult, useMutation } from '@tanstack/react-query';
import {
  forgotPasswordRequest,
  registerRequest,
  resetPasswordRequest,
} from './request';
import { useRecoilState } from 'recoil';
import {
  PopupModalForgotPass,
  PopupOtp,
  forgotPasswordState,
} from '../../store/atoms/auth';

export const useRegister = (): UseMutationResult<
  TMetaItem,
  TMetaErrorResponse,
  TRegisterPayload,
  unknown
> =>
  useMutation({
    mutationKey: ['register'],
    mutationFn: async (payload) => await registerRequest(payload),
  });

export const usePopupOtp = (): TOtpPopup => {
  const [get, set] = useRecoilState(PopupOtp);
  return {
    getPopupOtp: get,
    setPopupOtp: (val: boolean) => set(val),
  };
};

export const useForgot = (): UseMutationResult<
  TMetaItem,
  TMetaErrorResponse,
  TForgotPasswordPayload,
  unknown
> =>
  useMutation({
    mutationKey: ['forgot-password-post'],
    mutationFn: async (payload) => await forgotPasswordRequest(payload),
  });

export const usePopupForgotPassword = (): TForgotPasswordPopup => {
  const [get, set] = useRecoilState(forgotPasswordState);
  return {
    setPopupForgotPassword: (val: string) => set(val),
    getPopupForgotPassword: get,
  };
};

export const usePopupForgotPass = (): TusePopupForgotPass => {
  const [get, set] = useRecoilState(PopupModalForgotPass);
  return {
    setPopupStatus: (val: boolean) => set(val),
    getPopupStatus: get,
  };
};

export const useResetPassword = (): UseMutationResult<
  TMetaItem,
  TMetaErrorResponse,
  TResetPasswordPayload,
  unknown
> =>
  useMutation({
    mutationKey: ['reset-password-request-by-login'],
    mutationFn: async (payload) => await resetPasswordRequest(payload),
  });
