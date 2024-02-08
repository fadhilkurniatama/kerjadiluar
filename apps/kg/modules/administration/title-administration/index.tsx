'use client';

import { FC, ReactElement } from 'react';
import { RiCheckFill, RiErrorWarningFill } from 'react-icons/ri';
import { useGetAllAdministration } from '../../../hooks/administration/hook';
import { AdministrationStatus } from '../enum';

export const TitleAdministration: FC = (): ReactElement => {
  const { data, isLoading } = useGetAllAdministration();
  const getAdministrationStatus = data?.data?.details;

  if (isLoading) {
    return <></>;
  }

  return (
    <div className="title px-8 md:px-14 lg:px-16 w-full">
      <div className=" max-w-[1440px]  mx-auto">
        <h1 className="text-[20px] font-[600]  text-black md:text-left mb-7">
          Administrasi
        </h1>
        <div
          className={`${
            getAdministrationStatus?.status ===
            AdministrationStatus.NotSubmitted
              ? 'bg-yellow-100'
              : getAdministrationStatus?.status === AdministrationStatus.Pending
              ? 'bg-primary-100'
              : getAdministrationStatus?.status ===
                AdministrationStatus.Accepted
              ? 'bg-success-100'
              : 'bg-yellow-100'
          } w-full flex items-center gap-x-2 px-4 py-2.5 rounded-lg`}
        >
          <span className="text-2xl">
            {getAdministrationStatus?.status ===
            AdministrationStatus.NotSubmitted ? (
              <RiErrorWarningFill className="text-yellow-500 text-2xl" />
            ) : getAdministrationStatus?.status ===
              AdministrationStatus.Pending ? (
              <RiErrorWarningFill className="text-primary-500 text-2xl" />
            ) : getAdministrationStatus?.status ===
              AdministrationStatus.Accepted ? (
              <RiCheckFill className="text-success-500 text-2xl" />
            ) : (
              <RiErrorWarningFill className="text-red-500 text-2xl" />
            )}
          </span>
          {getAdministrationStatus?.status ===
          AdministrationStatus.NotSubmitted ? (
            <p className="text-yellow-500">
              Kamu belum mengisi administrasi, silahkan isi administrasi
              terlebih dahulu.
            </p>
          ) : getAdministrationStatus?.status ===
            AdministrationStatus.Pending ? (
            <p className="text-primary-500">
              Administrasi kamu sedang dalam proses persetujuan.
            </p>
          ) : getAdministrationStatus?.status ===
            AdministrationStatus.Accepted ? (
            <p className="text-success-500">
              Administrasi kamu sudah disetujui, kamu bisa mengambil rencana
              studi.
            </p>
          ) : (
            <p className="text-red-500">
              Kamu belum mengisi administrasi, silahkan isi administrasi
              terlebih dahulu.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
