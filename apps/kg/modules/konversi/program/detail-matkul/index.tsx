'use client';

import React from 'react';
import { BaseLayout } from '../../../../components/layouts/base/section';

import DetailPertemuan from './detail-pertemuan';
import Capaian from './Capaian';
import DetailPenilaian from './penilaian';
import { useGetDetailMatkulConversion } from '../../../../hooks/konversi/hook';

const DetailMataKuliahKonversiModule = ({ id }: { id: string }) => {
  const { data } = useGetDetailMatkulConversion(id);

  console.log(data);

  return (
    <BaseLayout title="Tahapan Konversi">
      <div className="px-6 md:px-14 lg:px-16 w-full min-h-[calc(94vh-72px)] flex">
        <div className="max-w-[1440px] mx-auto flex w-full flex-col">
          <DetailPertemuan />
          <Capaian />
          <DetailPenilaian />
        </div>
      </div>
    </BaseLayout>
  );
};

export default DetailMataKuliahKonversiModule;
