import { ModuleContentModule } from '../../../../../../../../modules/mystudy/module/module-content/module';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../../../components/layouts/base/section';
import { BreadCrumb } from '@kampus-gratis/components/atoms';

type Tparams = {
  params: {
    module: string;
    sessionId: string;
    subjectName: string;
    subjectId: string;
    content: string;
    moduleContentId: string;
  };
};

const MyStudyModulePage = ({ params }: Tparams): ReactElement => {
  const {
    content,
    moduleContentId,
    subjectName,
    module,
    sessionId,
    subjectId,
  } = params;
  const dataParams = { content, moduleContentId };
  const moduleContentBreadcrumb = [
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
    {
      name: decodeURIComponent(content.replace(/\+/g, ' ')),
      link: `/studi-ku/${subjectName}/${subjectId}/${module}/${sessionId}/${content}/${moduleContentId}`,
    },
  ];
  return (
    <BaseLayout title="Studi-ku">
      <BreadCrumb items={moduleContentBreadcrumb} bgColor="bg-white" />
      <ModuleContentModule dataParams={dataParams} />;
    </BaseLayout>
  );
};

export default MyStudyModulePage;
