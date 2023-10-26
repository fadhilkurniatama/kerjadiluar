'use client';

import { useGetAllAdministration } from '../../../hooks/administration/hook';
import React, { FC, ReactElement } from 'react';
import { RiErrorWarningFill } from 'react-icons/ri';
import { AdministrationStatus } from '../enum';

export const TitleAdministration: FC = (): ReactElement => {
  const { data } = useGetAllAdministration();
  const getAdministrationStatus = data?.data;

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
          } w-full flex items-center gap-x-4 px-4 py-2.5 rounded-lg`}
        >
          <RiErrorWarningFill
            className={`${
              getAdministrationStatus?.status ===
              AdministrationStatus.NotSubmitted
                ? 'text-yellow-500'
                : getAdministrationStatus?.status ===
                  AdministrationStatus.Pending
                ? 'text-primary-500'
                : getAdministrationStatus?.status ===
                  AdministrationStatus.Accepted
                ? 'text-success-500'
                : 'text-red-500'
            } `}
          />
          <p
            className={`${
              getAdministrationStatus?.status ===
              AdministrationStatus.NotSubmitted
                ? 'text-yellow-500'
                : getAdministrationStatus?.status ===
                  AdministrationStatus.Pending
                ? 'text-primary-500'
                : getAdministrationStatus?.status ===
                  AdministrationStatus.Accepted
                ? 'text-success-500'
                : 'text-red-500'
            } `}
          >
            {getAdministrationStatus?.status ===
            AdministrationStatus.NotSubmitted
              ? 'Kamu harus mengisi administrasi untuk bisa mengambil rencana studi.'
              : getAdministrationStatus?.status === AdministrationStatus.Pending
              ? 'Menunggu Persetujuan Approve'
              : getAdministrationStatus?.status ===
                AdministrationStatus.Accepted
              ? 'Kamu sudah bisa mengambil rencana studi.'
              : 'Kamu harus mengisi administrasi untuk bisa mengambil rencana studi.'}
          </p>
        </div>
      </div>
    </div>
  );
};
