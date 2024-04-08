import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { StudyPlanAssigmentDetailModule } from 'apps/kg/modules/mystudy/assignment/detail';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../../components';
import FooterCredit from '../../../../../../../components/footer/footer-credit/footer-credit';

type TParams = {
  params: {
    subjectName: string;
    subjectId: string;
    sessionId: string;
    assignmentId: string;
  };
};

export async function generateMetadata({ params }: TParams): Promise<Metadata> {
  const { subjectName } = params;

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )} - Tugas`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const StudyPlanAssigmentPage = ({ params }: TParams): ReactElement => {
  const { subjectName, subjectId, sessionId, assignmentId } = params;
  const studyAssigmentBreadcrumb = [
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
    {
      name: 'Tugas',
      link: `/studi-ku/${subjectName}/${subjectId}/tugas/${sessionId}`,
    },
    {
      name: 'Detail Tugas',
      link: `/studi-ku/${subjectName}/${subjectId}/tugas/${sessionId}/${assignmentId}`,
    },
  ];
  return (
    <BaseLayout title="Tugas">
      <BreadCrumb items={studyAssigmentBreadcrumb} bgColor="bg-neutral-50" />
      <StudyPlanAssigmentDetailModule />
      <FooterCredit />
    </BaseLayout>
  );
};

export default StudyPlanAssigmentPage;
