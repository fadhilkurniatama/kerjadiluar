import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../components/layouts/base/section';
import { ModuleMyStudyModule } from '../../../../../../modules/mystudy/module';
import FooterCredit from '../../../../../../components/footer/footer-credit/footer-credit';

type Tparams = {
  params: {
    module: string;
    sessionId: string;
    subjectName: string;
    subjectId: string;
  };
};

export async function generateMetadata({ params }: Tparams): Promise<Metadata> {
  const { subjectName } = params;

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )} - Modul`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const MyStudyModulePage = ({ params }: Tparams): ReactElement => {
  const { module, sessionId, subjectName, subjectId } = params;
  const dataParams = { module, sessionId };
  const myStudyModuleBreadcrumb = [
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
      <FooterCredit />
    </BaseLayout>
  );
};

export default MyStudyModulePage;
