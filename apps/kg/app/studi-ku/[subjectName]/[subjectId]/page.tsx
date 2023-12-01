import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../components';
import { SubjectDetailsModule } from '../../../../modules/mystudy/subject-details/module';
import FooterCredit from '../../../../components/footer/footer-credit/footer-credit';

type Tparams = {
  params: {
    subjectName: string;
    subjectId: string;
  };
};

export async function generateMetadata({ params }: Tparams): Promise<Metadata> {
  const { subjectName } = params;

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )}`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const MyStudyPage = ({ params }: Tparams): ReactElement => {
  const { subjectName, subjectId } = params;
  const dataParams = { subjectName, subjectId };

  const studyBreadcrumb = [
    {
      name: 'Beranda',
      link: '/beranda',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
    {
      name: decodeURIComponent(subjectName.replace(/\+/g, ' ')),
      link: `/studi-ku/${subjectName}/${subjectId}`,
    },
  ];

  return (
    <BaseLayout title="Studi-ku">
      <div className="w-full bg-neutral-50 px-6  md:px-14 lg:px-16">
        <div className="max-w-[1440px] mx-auto bg-white rounded-lg mb-10 mt-10 sm:mt-0 pb-10 shadow-sm">
          <BreadCrumb
            className="px-5"
            items={studyBreadcrumb}
            bgColor="bg-white"
          />
          <SubjectDetailsModule dataParams={dataParams} />
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default MyStudyPage;
