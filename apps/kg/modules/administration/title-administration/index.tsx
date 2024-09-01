'use client';

import { usePathname } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { RiCheckFill, RiErrorWarningFill } from 'react-icons/ri';
import { useGetAllAdministration } from '../../../hooks/administration/hook';
import { AdministrationStatus } from '../enum';
import { IoIosWarning } from 'react-icons/io';
import Link from 'next/link';
import { FaTelegram, FaWhatsapp } from 'react-icons/fa';

export const TitleAdministration: FC = (): ReactElement => {
  const { data, isLoading } = useGetAllAdministration();
  const getAdministrationStatus = data?.data?.details;
  const pathname = usePathname();

  const isBootcamp = pathname.includes('bootcamp');

  if (isLoading) {
    return <></>;
  }

  return (
    <div className="title px-8 md:px-14 lg:px-16 w-full">
      <div className="max-w-[1440px] mx-auto">
        <h1 className="text-2xl mt-6 font-bold text-black md:text-left mb-4">
          {isBootcamp ? 'Administrasi Bootcamp / Pelatihan' : 'Administrasi Perkuliahan'}
        </h1>
        <div
          className={`${
            getAdministrationStatus?.status ===
            AdministrationStatus.NotSubmitted
              ? 'bg-yellow-500'
              : getAdministrationStatus?.status === AdministrationStatus.Pending
              ? 'bg-primary-500'
              : getAdministrationStatus?.status ===
                AdministrationStatus.Accepted
              ? 'bg-green-600'
              : 'bg-yellow-500'
          } w-full flex items-center gap-x-2 px-4 py-2.5 rounded-lg`}
        >
          <span className="text-2xl">
            {getAdministrationStatus?.status ===
            AdministrationStatus.NotSubmitted ? (
              <RiErrorWarningFill className="text-white text-2xl" />
            ) : getAdministrationStatus?.status ===
              AdministrationStatus.Pending ? (
              <RiErrorWarningFill className="text-primary-100 text-2xl" />
            ) : getAdministrationStatus?.status ===
              AdministrationStatus.Accepted ? (
              <RiCheckFill className="text-success-100 text-2xl" />
            ) : (
              <RiErrorWarningFill className="text-red-100 text-2xl" />
            )}
          </span>
          {getAdministrationStatus?.status ===
          AdministrationStatus.NotSubmitted ? (
            <p className="text-white">
              Kamu belum mengisi administrasi, silahkan isi administrasi
              terlebih dahulu.
            </p>
          ) : getAdministrationStatus?.status ===
            AdministrationStatus.Pending ? (
            <p className="text-primary-100">
              Administrasi kamu sedang dalam proses persetujuan.
            </p>
          ) : getAdministrationStatus?.status ===
            AdministrationStatus.Accepted ? (
            <p className="text-success-100">
              {isBootcamp
                ? 'Administrasi kamu sudah disetujui, kamu bisa mengambil bootcamp'
                : 'Administrasi kamu sudah disetujui, silahkan gabung ke grup Telegram dan WhatsApp'}
            </p>
          ) : (
            <p className="text-white">
              Kamu belum mengisi administrasi, silahkan isi administrasi
              terlebih dahulu.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
