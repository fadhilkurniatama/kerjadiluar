'use client';

// OTP module — disabled, register is now direct (no email verification)
// This file is kept as a placeholder for when email verification is re-enabled

import { FC } from 'react';

type TOTPProps = {
  email: string;
  type: 'REGISTER' | 'FORGOT_PASSWORD';
};

export const OtpModule: FC<TOTPProps> = () => {
  return null;
};
