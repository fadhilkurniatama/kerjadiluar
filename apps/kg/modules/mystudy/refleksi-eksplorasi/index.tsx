'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../../components';
import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const ReflesiEksplorasiModule = ({
  subjectName,
  subjectId,
  sessionId,
}: {
  subjectName: string;
  subjectId: string;
  sessionId: string;
}) => {
  const pathName = usePathname();

  const ITEMS = [
    {
      name: 'Beranda',
      link: '/',
    },
    {
      name: 'Studi Ku',
      link: '/studi-ku',
    },
    {
      name: decodeURIComponent(subjectName.replace(/\+/g, ' ')),
      link: `/studi-ku/${subjectName}/${subjectId}`,
    },
    {
      name: 'Refleksi Eksplorasi',
      link: `/studi-ku/${subjectName}/${subjectId}/refleksi-eksplorasi/${sessionId}`,
    },
  ];

  return (
    <BaseLayout>
      <BreadCrumb items={ITEMS} />
      <main className="w-full max-w-[1440px] mx-auto my-4 max-h-max">
        <div className="w-full flex flex-col gap-12">
          <section className="w-full bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-semibold">Refleksi Eksplorasi</h1>
            <p className="mt-2 text-lg text-gray-500 font-normal">
              Pertemuan 1
            </p>
          </section>
          <section className="bg-white py-10 px-40 rounded-lg shadow-md flex justify-center items-center gap-5">
            <Image
              src="/images/refleksi-ekplorasi/refleksi.svg"
              alt="ekplorasi"
              width={500}
              height={500}
              className="object-contain"
            />
            <div className="flex flex-col gap-5">
              <h1 className="text-2xl font-semibold">Deskripsi</h1>
              <p className="text-lg text-gray-500 text-justify">
                Refleksi Eksplorasi dilakukan dengan tujuan untuk meningkatkan
                pemahaman diri, memperkuat koneksi antara teori dan praktik,
                serta merancang strategi perbaikan atau pengembangan diri ke
                depannya. Dengan refleksi, pengguna dapat mengidentifikasi
                pencapaian, tantangan, dan area yang perlu diperbaiki,
                menciptakan lingkungan pembelajaran yang lebih efektif dan
                memastikan pertumbuhan yang berkelanjutan.
              </p>
              <span className="w-full flex gap-5 justify-between items-center">
                <Link
                  href={`${pathName}/riwayat`}
                  className="w-full border-2 border-blue-400  py-2 rounded-lg text-blue-400 text-center"
                >
                  Riwayat Refleksi Eksplorasi
                </Link>
                <Link
                  href={`${pathName}/refleksi`}
                  className=" text-center w-full py-2 bg-blue-400 rounded-lg text-white hover:bg-blue-400/90"
                >
                  Mulai
                </Link>
              </span>
            </div>
          </section>
        </div>
      </main>
    </BaseLayout>
  );
};

export default ReflesiEksplorasiModule;
