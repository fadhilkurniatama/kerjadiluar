import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../components';
import { DiskusiStudikuModule } from '../../../../../../modules/mystudy/discussion';

type TParams = {
  params: {
    subjectName: string;
    subjectId: string;
  };
};

export async function generateMetadata({ params }: TParams): Promise<Metadata> {
  const { subjectName } = params;

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )} - Diskusi`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const DiskusiStudikuPage = ({ params }: TParams): ReactElement => {
  const { subjectName, subjectId } = params;
  const DiskusiStudikuBreadcrumb = [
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
