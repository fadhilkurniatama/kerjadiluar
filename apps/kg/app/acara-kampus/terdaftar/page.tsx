'use client';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from 'apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampusRegistered } from 'apps/kg/utils/constantAcaraKampus';
import { RegisteredEvent } from 'apps/kg/modules/acara-kampus/registered/module';

const EventPages: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={constantAcaraKampusRegistered} />
      <div className="w-full px-6 py-5 md:px-8 lg:px-[60px] bg-neutral-100 h-screen">
        <RegisteredEvent />
      </div>
    </BaseLayout>
  );
};

export default EventPages;
