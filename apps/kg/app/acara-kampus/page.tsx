'use client';
import React from 'react';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import AcaraKampusModule from 'apps/kg/modules/acara-kampus/module';
import { BaseLayout } from 'apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampus } from 'apps/kg/utils/constantAcaraKampus';

const AcaraKampusPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <div className=" bg-neutral-100">
        <BreadCrumb items={constantAcaraKampus} />
        <AcaraKampusModule />
      </div>
    </BaseLayout>
  );
};

export default AcaraKampusPage;
