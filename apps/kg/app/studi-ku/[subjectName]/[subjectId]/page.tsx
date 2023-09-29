import { ReactElement } from 'react';
import { SubjectDetailsModule } from '../../../../modules/mystudy/subject-details/module';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../../../components';
type Tparams = {
  params: {
    subjectName: string;
    subjectId: string;
  };
};
const MyStudyPage = ({ params }: Tparams): ReactElement => {
  const { subjectName, subjectId } = params;
  const dataParams = { subjectName, subjectId };

  const studyBreadcrumb = [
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
  ];

  return (
    <BaseLayout title="Studi-ku">
      <BreadCrumb items={studyBreadcrumb} bgColor="bg-white" />
      <SubjectDetailsModule dataParams={dataParams} />
    </BaseLayout>
  );
};

export default MyStudyPage;
