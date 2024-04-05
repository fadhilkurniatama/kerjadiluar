'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { BiArrowBack } from 'react-icons/bi';
import { z } from 'zod';
import { BaseLayout } from '../../../../components';
import { usePostRefleksiEksplorasi } from '../../../../hooks/mystudy/refleksi-eksplorasi/hook';
import { useGetRiwayatRefleksi } from '../../../../hooks/mystudy/riwayat-refleksi/hooks';

const RefleksiModule = ({
  subjectName,
  subjectId,
  sessionId,
}: {
  subjectName: string;
  subjectId: string;
  sessionId: string;
}) => {
  const router = useRouter();
  const { data } = useGetRiwayatRefleksi(sessionId);
  const { mutate } = usePostRefleksiEksplorasi(sessionId);
  const teacher = data?.data?.teacher;

  const ValidationRefleksi = z.object({
    inputRefleksi: z.string().min(36, 'Minimal 36 Karakter'),
  });

  const [inputRefleksi, setInputRefleksi] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      ValidationRefleksi.parse({ inputRefleksi });
      const payload = {
        message: inputRefleksi,
      };
      mutate(payload, {
        onSuccess: () => {
          setInputRefleksi('');
          setError('');
          toast.success('Refleksi terkirim');
          router.push(
            `/studi-ku/${subjectName}/${subjectId}/refleksi-eksplorasi/${sessionId}/riwayat`
          );
        },
        onError: (err) => {
          toast.error(err.message);
        },
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.errors[0].message);
      }
    }
  };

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
    {
      name: 'Refleksi',
      link: `/studi-ku/${subjectName}/${subjectId}/refleksi-eksplorasi/${sessionId}/refleksi`,
    },
  ];

  return (
    <BaseLayout>
      <BreadCrumb items={ITEMS} />
      <main className="w-full max-w-[1440px] mx-auto my-4 max-h-max">
        <div className="w-full flex flex-col gap-8">
          <section className="w-full bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-semibold">Refleksi Eksplorasi</h1>
            <p className="mt-2 text-lg text-gray-500 font-normal">
              Pertemuan {data?.data?.session_no}
            </p>
          </section>
          <section className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center gap-2">
              <Image
                src={teacher?.avatar ? teacher?.avatar : '/images/avatar.png'}
                alt="placeholder"
                width={50}
                height={50}
                className="rounded-full"
              />
              <span>
                <p className="font-semibold">{teacher?.full_name}</p>
                <p className="text-xs text-green-600 font-medium">Pengajar</p>
              </span>
            </div>
            <h3 className="text-xl font-semibold mt-5">
              Apa yang kamu ketahui secara keseluruhan dari pertemuan ini?
            </h3>
            <textarea
              className="w-full h-40 mt-2 p-2 bg-gray-50 border border-gray-300 rounded-lg"
              placeholder="Masukkan jawaban anda..."
              value={inputRefleksi}
              onChange={(e) => setInputRefleksi(e.target.value)}
            />
            {error && <p className="text-red-500 text-sm">* {error}</p>}
            <span className="flex justify-between items-center">
              <Link
                href={`/studi-ku/${subjectName}/${subjectId}/refleksi-eksplorasi/${sessionId}`}
                className="mt-7 flex items-center gap-2 border-2 border-blue-400 text-blue-400 py-2 px-6 rounded-lg"
              >
                <BiArrowBack />
                Kembali
              </Link>
              <button
                type="submit"
                className="bg-blue-400 text-white py-2 px-6 rounded-lg hover:bg-blue-400/90"
                onClick={handleSubmit}
              >
                Selesai
              </button>
            </span>
          </section>
        </div>
      </main>
    </BaseLayout>
  );
};

export default RefleksiModule;
