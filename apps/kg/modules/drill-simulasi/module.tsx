import { FC, Fragment, ReactElement } from 'react';
import { BaseLayout } from '../../components';
import { BreadCrumb } from '../../components/bread-crumb/index';
import { drillSimulasionBreadCumbs } from './constant';
import { HeroSection } from './section/hero/hero';
import { ContentSection } from './section/content/content';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';

export const DrillSimulasiModule: FC = (): ReactElement => {
  return (
    <Fragment>
      <BaseLayout>
        <BreadCrumb items={drillSimulasionBreadCumbs} bgColor="bg-neutral-50" />
        <div className="px-6 md:px-8 lg:px-10 w-full max-w-[1440px] mx-auto">
          <HeroSection />
          <ContentSection />
        </div>
        <FooterCredit />
      </BaseLayout>
    </Fragment>
  );
};
