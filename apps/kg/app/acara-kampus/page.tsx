'use client';
import React from 'react';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from 'apps/kg/components';
import AcaraKampusModule from 'apps/kg/modules/acara-kampus/module';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampus } from 'apps/kg/utils/constantAcaraKampus';

const AcaraKampusPage: NextPage = (): ReactElement => {
  return (
    <>
      <BaseLayout>
        <BreadCrumb items={constantAcaraKampus} />
        <AcaraKampusModule />
      </BaseLayout>
    </>
  );
};

export default AcaraKampusPage;
