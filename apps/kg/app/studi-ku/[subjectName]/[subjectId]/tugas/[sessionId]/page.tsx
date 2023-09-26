import { NextPage } from 'next';
import { ReactElement } from 'react';
import StudyPlanAssigmentModule from '../../../../../../modules/mystudy/assignment';
import { BaseLayout } from '../../../../../../components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';

const StudyPlanAssigmentPage = ({
  params,
}: {
  params: {
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
}): ReactElement => {
  const { subjectName, subjectId, sessionId } = params;
  const studyAssigmentBreadcrumb = [
    {
      name: 'Dashboard',
      link: '/dashboard',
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
      link: `/studi-ku/${subjectName}/${subjectId}/tugas`,
    },
  ];
  return (
    <BaseLayout title="Tugas">
      <BreadCrumb items={studyAssigmentBreadcrumb} bgColor="bg-white" />
      <StudyPlanAssigmentModule />
    </BaseLayout>
  );
};

export default StudyPlanAssigmentPage;
