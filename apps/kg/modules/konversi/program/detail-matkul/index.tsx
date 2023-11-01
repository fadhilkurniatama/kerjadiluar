import React from 'react';
import { BaseLayout } from '../../../../components/layouts/base/section';
import Capaian from './Capaian';
import DetailPertemuan from './detail-pertemuan';

const DetailMataKuliahKonversiModule = () => {
  return (
    <BaseLayout title="Tahapan Konversi">
      <div className="px-6 md:px-14 lg:px-16 w-full min-h-[calc(94vh-72px)] flex">
        <div className="max-w-[1440px] mx-auto flex w-full flex-col">
          <DetailPertemuan />
          <Capaian />
        </div>
      </div>
    </BaseLayout>
  );
};

export default DetailMataKuliahKonversiModule;
