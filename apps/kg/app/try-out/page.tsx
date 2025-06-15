import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../components';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import { TryOutBreadcrumb } from '../../modules/try-out/constant';
import TryOutModule from '../../modules/try-out/module';
// import TryOutModule from '../../modules/try-out/module';

export const metadata: Metadata = {
  title: 'Try Out',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const TryOutPage: NextPage = (): ReactElement => {
  return (
    <>
      <BaseLayout title="Studi-Ku">
        <div className="w-full bg-neutral-50">
          <BreadCrumb items={TryOutBreadcrumb} bgColor="bg-neutral-50" />
          <div className="max-w-[1440px] mx-auto mb-10 mt-10 sm:mt-0">
            <TryOutModule />
          </div>
        </div>
        <FooterCredit />
      </BaseLayout>
    </>
  );
};

export default TryOutPage;
