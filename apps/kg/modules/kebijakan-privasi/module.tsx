import { BaseLayout } from '../../components';
import { BreadCrumb } from '../../components/bread-crumb/index';
import React from 'react';
import { kebijakanPrivaciBreadCumbs } from './constant';

const KebijakanPrivasiModule = () => {
  return (
    <BaseLayout>
      <BreadCrumb items={kebijakanPrivaciBreadCumbs} bgColor="bg-neutral-50" />
      <div className="px-6 md:px-8 lg:px-10 w-full max-w-[1440px] mx-auto">
        <div className="py-10 flex-col gap-3 ">
          <div>
            <h1 className="text-3xl font-bold">Kebijakan Privasi</h1>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default KebijakanPrivasiModule;
