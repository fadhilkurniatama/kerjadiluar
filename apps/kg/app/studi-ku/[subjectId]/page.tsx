import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from 'apps/kg/components';
import FooterCredit from 'apps/kg/components/footer/footer-credit/footer-credit';
import { SubjectDetailsModule } from 'apps/kg/modules/mystudy/subject-details/module';
import { Metadata } from 'next';
import { ReactElement } from 'react';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Kampus Gratis - Studi Ku - Detail Mata Pelajaran` ,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const MyStudyPage = (): ReactElement => {

  return (
    <BaseLayout title="Studi-ku">
      <div className="w-full bg-neutral-50 px-6  md:px-14 lg:px-16">
        <div className="max-w-[1440px] mx-auto bg-white rounded-lg mb-10 mt-10 sm:mt-0 pb-10 shadow-sm">
          <SubjectDetailsModule />
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default MyStudyPage;
