'use client';

import {
  useForgot,
  usePopupForgotPass,
} from '../../../hooks/authentications/hook';
import { validationSchemaForgot } from '../../../config/validation/authentications/forgot';
import { FC, useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PopupModal } from '@/components/molecules';
import { Button, TextField } from '@/components/atoms';
import Link from 'next/link';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

type ValidationSchema = z.infer<typeof validationSchemaForgot>;

export const ForgotModule: FC = () => {
  const { setPopupStatus, getPopupStatus } = usePopupForgotPass();
  const [sent, setSent] = useState(false);

  const {
    control,
    formState: { isValid, errors },
    handleSubmit,
  } = useForm<ValidationSchema>({
    resolver: zodResolver(validationSchemaForgot),
    mode: 'all',
    defaultValues: {
      email: '',
    },
  });

  const { mutate, isLoading } = useForgot();

  const onSubmit = handleSubmit((data) => {
    mutate(data, {
      onSuccess: () => {
        setSent(true);
        toast.success('Instruksi reset password telah dikirim ke email Anda', {
          position: 'top-right',
          autoClose: 5000,
        });
      },
      onError: (error) => {
        toast.error(error?.response?.data?.message as string, {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'light',
        });
      },
    });
  });

  return (
    <PopupModal
      onClose={() => {
        setPopupStatus(false);
        setSent(false);
      }}
      lookup={getPopupStatus}
      className="!w-[100%] text-md md:px-16 sm:px-14"
      popupTitle="Lupa Kata Sandi"
    >
      {sent ? (
        <div className="mb-5 lg:text-[16px] md:text-[14px] text-center">
          <p className="mb-4">
            Jika email Anda terdaftar, instruksi reset password telah dikirim.
          </p>
          <p className="text-sm text-neutral-500">
            Silakan cek email Anda dan ikuti instruksi untuk mereset password.
          </p>
          <div className="flex justify-center mt-6">
            <Button
              type="button"
              onClick={() => {
                setPopupStatus(false);
                setSent(false);
              }}
              className="w-fit px-8 py-3 h-auto text-[16px] text-white rounded-lg border-2 border-neutral-200 appearance-none bg-red-600 hover:bg-red-700 font-[600] tracking-wide"
            >
              Tutup
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-5 lg:text-[16px] md:text-[14px]">
            Masukkan alamat email Anda yang terdaftar. Kami akan
            <br />
            mengirimkan instruksi untuk mengatur ulang kata sandi Anda.
          </div>

          <form className="flex flex-col w-full !justify-end" onSubmit={onSubmit}>
            <label className="text-start font-[500] text-[16px] mb-1">
              Email
              <TextField
                type="email"
                variant="lg"
                name={'email'}
                control={control}
                placeholder="Masukan Email Anda"
                status={errors.email ? 'error' : 'none'}
                message={errors.email?.message}
              />
            </label>

            <div className="flex justify-center text-center w-full">
              <Button
                type="submit"
                disabled={!isValid}
                className=" w-fit px-8 py-3 disabled:bg-neutral-400 h-auto text-[16px] text-white rounded-lg border-2 border-neutral-200 appearance-none bg-red-600 hover:bg-red-700 font-[600] tracking-wide"
                loading={isLoading ? 'Sedang Memuat...' : ''}
              >
                Kirim
              </Button>
            </div>
          </form>
        </>
      )}
    </PopupModal>
  );
};
