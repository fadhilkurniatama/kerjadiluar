'use client';

import React, { useState } from 'react';
import { BaseLayout } from '../../components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { SimulasiRoleplayBreadcrumb } from './constant';
import { FaCircleInfo } from 'react-icons/fa6';
import Image from 'next/image';
import { IoClose } from 'react-icons/io5';

export default function SimulasiRoleplayModules() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BaseLayout>
      <BreadCrumb items={SimulasiRoleplayBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mx-auto min-h-[80vh] space-y-12 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <h2 className="text-2xl font-bold mt-10">Simulasi & Roleplay</h2>
          <div className="bg-blue-100/50 rounded-md p-4 mt-4 w-full text-blue-base relative">
            <h3 className="text-lg font-bold flex items-center gap-2">
              Simulasi & Roleplay
              <span>
                <FaCircleInfo
                  className="inline-block text-blue-base cursor-pointer hover:text-blue-base/80"
                  onClick={() => setIsOpen(!isOpen)}
                />
              </span>
            </h3>
            {isOpen && (
              <div className="absolute bg-white rounded-md shadow-md inset md:-top-12 md:left-56 border border-gray-300 text-black">
                <div className="flex justify-between items-center">
                  <p className="font-bold p-4">Aturan</p>
                  <IoClose
                    className="cursor-pointer mr-6 text-lg"
                    onClick={() => setIsOpen(false)}
                  />
                </div>
                <div className="border-b-2 border-gray-300 w-full" />
                <ol className="list-decimal pl-10 py-4 pr-4 text-gray-500">
                  <li>
                    Hormati sesama peserta dan fasilitator dengan berkomunikasi
                    secara sopan dan menghargai pendapat.
                  </li>
                  <li>
                    Hindari penggunaan bahasa kasar, merendahkan, atau
                    menyakitkan hati.
                  </li>
                  <li>
                    Hargai keberagaman dan hindari tindakan atau komentar yang
                    dapat menyebabkan diskriminasi.
                  </li>
                  <li>
                    Berpartisipasi dengan semangat inklusif dan mendukung
                    keragaman peran.
                  </li>
                  <li>Tepat waktu untuk sesi simulasi roleplay.</li>
                  <li>
                    Beri tahu fasilitator jika ada keterlambatan atau
                    ketidakhadiran yang tidak terduga.
                  </li>
                  <li>
                    Jelaskan batasan antara tindakan karakter (IC) dan
                    perbincangan di luar karakter (OOC).
                  </li>
                  <li>
                    Gunakan saluran khusus untuk perbincangan OOC agar tidak
                    membingungkan.
                  </li>
                  <li>
                    Pahami karakteristik dan tugas peran masing-masing dengan
                    baik sebelum simulasi dimulai.
                  </li>
                  <li>
                    Patuhi aturan peran yang telah disampaikan oleh fasilitator
                    saat di zoom.
                  </li>
                  <li>
                    Jangan ragu untuk bertanya atau meminta klarifikasi jika ada
                    hal yang tidak jelas.
                  </li>
                  <li>Pastikan pemahaman sebelum melanjutkan simulasi.</li>
                  <li>
                    Penilaian akan diberikan berdasarkan partisipasi aktif,
                    pemahaman peran, dan kontribusi positif.
                  </li>
                  <li>
                    Pemenang atau penghargaan akan diumumkan sesuai ketentuan
                    setelah simulasi selesai.
                  </li>
                </ol>
              </div>
            )}
            <p className="mt-2">Lihat detail tentang simulasi & roleplay</p>
          </div>
          <div className="flex justify-between gap-4 flex-col md:flex-row">
            <div className="w-full rounded-lg shadow-lg flex items-center flex-col py-6 text-center">
              <Image
                src={'/images/simulasi-dan-roleplay/simulasi.png'}
                alt="Simulasi"
                width={70}
                height={70}
                className="mb-6"
              />
              <p>Tes yang membantu anda memahami diri sendiri lebih baik.</p>
              <button className="px-6 py-2 bg-blue-500 text-white mt-4 rounded-md w-max">
                Test Simulasi
              </button>
            </div>
            <div className="w-full rounded-lg shadow-lg flex items-center flex-col py-6 text-center">
              <Image
                src={'/images/simulasi-dan-roleplay/roleplay.png'}
                alt="Roleplay"
                width={70}
                height={70}
                className="mb-6"
              />
              <p>Tes yang membantu anda menemukan bidang karier yang sesuai.</p>
              <button className="px-6 py-2 bg-blue-500 text-white mt-4 rounded-md w-max">
                Test Roleplay
              </button>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
