import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../components';
import { DiskusiStudikuModule } from '../../../../../../modules/mystudy/discussion';

const DiskusiStudikuPage = ({
  params,
}: {
  params: {
    subjectName: string;
    subjectId: string;
  };
}): ReactElement => {
  const { subjectName, subjectId } = params;
  const DiskusiStudikuBreadcrumb = [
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
      name: 'Diskusi',
      link: `/studi-ku/${subjectName}/${subjectId}/diskusi`,
    },
  ];
  return (
    <BaseLayout title="Diskusi">
      <BreadCrumb items={DiskusiStudikuBreadcrumb} bgColor="bg-neutral-50" />
      <DiskusiStudikuModule subjectId={subjectId} />
    </BaseLayout>
  );
};

export default DiskusiStudikuPage;
