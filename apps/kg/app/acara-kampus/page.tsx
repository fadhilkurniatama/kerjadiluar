'use client';
import React from 'react';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import AcaraKampusModule from '../../modules/acara-kampus/module';
import { BaseLayout } from '../../../kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampus } from '../../utils/constantAcaraKampus';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';

const AcaraKampusPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={constantAcaraKampus} />
      <div className=" bg-neutral-100">
        <div className="w-full px-6 py-5 md:px-8 lg:px-[60px] bg-neutral-100 h-screen">
          <AcaraKampusModule />
        </div>
        <FooterCredit />
      </div>
    </BaseLayout>
  );
};

export default AcaraKampusPage;
