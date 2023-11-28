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
      <BreadCrumb items={studyBreadcrumb} bgColor="bg-white" />
      <SubjectDetailsModule dataParams={dataParams} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default MyStudyPage;
