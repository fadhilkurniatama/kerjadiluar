import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../components';
import StudyPlanAssigmentModule from '../../../../../../modules/mystudy/assignment';

const StudyPlanAssigmentPage = ({
  params,
}: {
  params: {
    subjectName: string;
    subjectId: string;
  };
}): ReactElement => {
  const { subjectName, subjectId } = params;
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
      <BreadCrumb items={studyAssigmentBreadcrumb} bgColor="bg-neutral-50" />
      <StudyPlanAssigmentModule />
    </BaseLayout>
  );
};

export default StudyPlanAssigmentPage;
