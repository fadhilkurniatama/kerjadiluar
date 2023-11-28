import React from 'react';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import AcaraKampusModule from '../../modules/acara-kampus/module';
import { BaseLayout } from '../../../kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { constantAcaraKampus } from '../../utils/constantAcaraKampus';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Acara Kampus',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const AcaraKampusPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={constantAcaraKampus} />
      <div className=" bg-neutral-100">
        <div className="w-full py-5 md:px-8 lg:px-[60px] min-h-[calc(100vh-140px)]">
          <AcaraKampusModule />
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default AcaraKampusPage;
