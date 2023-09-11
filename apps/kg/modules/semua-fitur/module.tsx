"use client"

import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import { BaseLayout } from '../../../kg/components/layouts/base';
import { FC, ReactElement } from 'react';
import Features from '../../components/semua-fitur/Section/FeaturesMain';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { LayoutFooter } from '../../components/footer/footer-layout/footer';

export const SemuaFiturModule: FC = (): ReactElement => {
    const allFeatures = [
        {
          name: "Home",
          link: "/",
        },
        {
          name: "Semua Fitur",
          link: "/semua-fitur",
        },
      ];

  return (
    <BaseLayout title="Semua Fitur">
           <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-14">
    <BreadCrumb items={allFeatures} />
        </div>
   
    <Features />
  
    <LayoutFooter/>
  </BaseLayout>
  );
};
