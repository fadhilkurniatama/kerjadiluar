'use client';

import React, { useState } from 'react';
import { BaseLayout } from '../../components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { SimulasiRoleplayBreadcrumb } from './constant';
import { FaCircleInfo } from 'react-icons/fa6';
import Image from 'next/image';
import { IoClose } from 'react-icons/io5';
import RulesCard from './common/rules-card';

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
                <RulesCard setIsOpen={setIsOpen} />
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
