import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../components';
import { MyStudyModule } from '../../modules/mystudy/mystudy-module/module';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Studi Ku',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const MyStudyPage: NextPage = (): ReactElement => {
  const studyBreadcrumb = [
    {
      name: 'Beranda',
      link: '/beranda',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
  ];

  return (
    <BaseLayout title="Studi-ku">
      <div className="w-full bg-neutral-50 px-6  md:px-14 lg:px-16">
        <div className="max-w-[1440px] mx-auto bg-white rounded-lg mb-10 mt-10 sm:mt-0 shadow-sm">
          <BreadCrumb
            className="px-5"
            items={studyBreadcrumb}
            bgColor="bg-white"
          />
          <MyStudyModule />
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default MyStudyPage;
