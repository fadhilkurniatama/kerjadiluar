import Image from 'next/image';
import React from 'react';
import OrangBingungIcon from '../../../../public/images/mystudy/mystudy-module/orang-bingung.svg';
const FinishModule = () => {
  return (
    <div className="w-full min-h-[calc(100vh-500px)] flex items-center justify-center">
      <div className="w-fitp-1 lg:p-4 bg-white dark:bg-gray-600 mb-10">
        <Image
          src={OrangBingungIcon}
          alt="simulasi-null"
          style={{
            width: 'auto',
            height: 'auto',
          }}
        />
        <h1 className="text-xl font-bold text-center">
          Tidak Ada Data Mata Kuliah Selesai
        </h1>
      </div>
    </div>
  );
};

export default FinishModule;
