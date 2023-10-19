import { ReactElement } from 'react';
import { ModuleMyStudyModule } from '../../../../../../modules/mystudy/module';
import { BaseLayout } from '../../../../../../components/layouts/base/section';
import { BreadCrumb } from '@kampus-gratis/components/atoms';

type Tparams = {
  params: {
    module: string;
    sessionId: string;
    subjectName: string;
    subjectId: string;
  };
};

const MyStudyModulePage = ({ params }: Tparams): ReactElement => {
  const { module, sessionId, subjectName, subjectId } = params;
  const dataParams = { module, sessionId };
  const myStudyModuleBreadcrumb = [
    {
      name: 'Beranda',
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
      name: `${module
        .split('-')
        .join(' ')
        .replace(/^\w/, (c) => c.toUpperCase())}`,
      link: `/studi-ku/${subjectName}/${subjectId}/${module}/${sessionId}`,
    },
  ];
  return (
    <BaseLayout title="Studi-ku">
      <BreadCrumb items={myStudyModuleBreadcrumb} bgColor="bg-white" />
      <ModuleMyStudyModule dataParams={dataParams} />
    </BaseLayout>
  );
};

export default MyStudyModulePage;
