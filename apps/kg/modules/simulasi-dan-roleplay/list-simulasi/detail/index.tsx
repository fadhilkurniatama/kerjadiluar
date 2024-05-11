import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import React from 'react';
import { SimulasiListBreadcrumb } from '../../constant';
import DetailSimulasiTable from '@kampus-gratis/apps/kg/components/simulasi-dan-roleplay/detail-simulasi';

export default function DetailSimulasiModules() {
  return (
    <BaseLayout>
      <BreadCrumb items={SimulasiListBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mx-auto my-12 space-y-8 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <DetailSimulasiTable />
        </div>
      </div>
    </BaseLayout>
  );
}
