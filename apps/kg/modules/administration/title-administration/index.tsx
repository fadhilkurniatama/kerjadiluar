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
          {isBootcamp ? 'Administrasi Bootcamp' : 'Administrasi Perkuliahan'}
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
                : 'Administrasi kamu sudah disetujui, kamu bisa mengambil rencana studi.'}
            </p>
          ) : (
            <p className="text-white">
              Kamu belum mengisi administrasi, silahkan isi administrasi
              terlebih dahulu.
            </p>
          )}
        </div>
        {!isBootcamp && data?.data?.studies.length !== 0 ? (
          <div className="p-6 border mt-4 rounded-lg">
            <h2 className="mb-1 text-2xl font-bold">
              Gabung grup mahasiswa baru
            </h2>
            <p className="mb-4 text-gray-600">
              Bergabunglah dengan grup mahasiswa baru kami di Telegram dan
              WhatsApp
            </p>
            <div className="flex gap-2 flex-col sm:flex-row">
              <CommunityCard
                title="Grup Telegram"
                description="Bergabung dengan kami di Telegram."
                icon={<FaTelegram size={32} className="text-blue-500" />}
                buttonText="Gabung"
                href="https://t.me/+GY8KkO-tDyo3OWI1"
              />
              <CommunityCard
                title="Grup WhatsApp"
                description="Bergabung dengan kami di WhatsApp."
                icon={<FaWhatsapp size={32} className="text-green-500" />}
                buttonText="Gabung"
                href="https://chat.whatsapp.com/Lj6HdtudxXQA73Y68Mcfrs"
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const CommunityCard = ({
  title,
  description,
  icon,
  buttonText,
  href,
}: {
  title: string;
  description: string;
  icon: ReactElement;
  buttonText: string;
  href: string;
}) => {
  return (
    <div className="w-full flex items-center justify-between p-4 bg-white border border-gray-300 rounded-lg shadow-sm">
      <div className="flex items-center ">
        <div className="flex-shrink-0  ">{icon}</div>
        <div className="ml-4">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
      <Link href={href} passHref target="_blank">
        <button className="px-4 py-2 font-semibold text-white bg-blue-base rounded-md">
          {buttonText}
        </button>
      </Link>
    </div>
  );
};
