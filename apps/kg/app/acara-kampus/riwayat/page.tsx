'use client';
import { BaseLayout } from 'apps/kg/components';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampusRiwayat } from 'apps/kg/utils/constantAcaraKampus';

const EventPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={constantAcaraKampusRiwayat} />
      <div className="w-full px-10 py-10 lg:px-20 bg-neutral-100"></div>
    </BaseLayout>
  );
};

export default EventPage;
