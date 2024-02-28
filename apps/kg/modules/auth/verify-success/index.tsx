'use client';

import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { AuthLayout } from 'apps/kg/components';
import { useRouter } from 'next/navigation';
import { FC, Suspense } from 'react';

export const VerifySuccessModule: FC = () => {
  const router = useRouter();
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <AuthLayout
        h="screen"
        title="Verifikasi Berhasil"
        description="Terimakasih telah memverifikasi akun, silahkan Masuk!"
      >
        <div className="flex justify-center w-full md:justify-start">
          <Button
            className="w-auto h-auto text-[18px] text-white py-3 rounded-lg appearance-none bg-primary-600 font-[600] px-10 -mt-4"
            type="button"
            onClick={() => router.push('/auth/login')}
          >
            Masuk ke Kampus Gratis
          </Button>
        </div>
      </AuthLayout>
    </Suspense>
  );
};
