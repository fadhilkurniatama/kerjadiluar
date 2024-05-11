'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import DetailSimulasiTable from '@kampus-gratis/apps/kg/components/simulasi-dan-roleplay/detail-simulasi';
import TakeSimulasi from '@kampus-gratis/apps/kg/components/simulasi-dan-roleplay/take-simulasi';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { useState } from 'react';
import { SimulasiListBreadcrumb } from '../../constant';

export default function DetailSimulasiModules() {
  const [isTake, setIsTake] = useState(false);

  return (
    <BaseLayout>
      <BreadCrumb items={SimulasiListBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mx-auto mt-4 mb-12 space-y-4 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          {!isTake ? (
            <DetailSimulasiTable setIsTake={setIsTake} />
          ) : (
            <TakeSimulasi setIsTake={setIsTake} />
          )}
        </div>
      </div>
    </BaseLayout>
  );
}
