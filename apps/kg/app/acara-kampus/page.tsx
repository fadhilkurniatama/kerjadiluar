'use client';
import React from 'react';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import AcaraKampusModule from 'apps/kg/modules/acara-kampus/module';
import { BaseLayout } from 'apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampus } from 'apps/kg/utils/constantAcaraKampus';
import FooterCredit from 'apps/kg/components/footer/footer-credit/footer-credit';

const AcaraKampusPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={constantAcaraKampus} />
      <div className=" bg-neutral-100">
        <AcaraKampusModule />
        <FooterCredit />
      </div>
    </BaseLayout>
  );
};

export default AcaraKampusPage;
