import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import FooterCredit from '../../../../../../../../components/footer/footer-credit/footer-credit';
import { BaseLayout } from '../../../../../../../../components/layouts/base/section';
import { ModuleContentModule } from '../../../../../../../../modules/mystudy/module/module-content/module';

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
    {
      name: decodeURIComponent(
        content.replace(/\+/g, ' ').substring(0, 21) + '...'
      ),
      link: `/studi-ku/${subjectName}/${subjectId}/${module}/${sessionId}/${content}/${moduleContentId}`,
    },
  ];
  return (
    <BaseLayout title="Studi-ku">
      <div className="w-full bg-neutral-50 px-6  md:px-14 lg:px-16">
        <div className="max-w-[1440px] mx-auto bg-white rounded-lg mb-10 pb-10 shadow-sm">
          <BreadCrumb
            className="px-5"
            items={moduleContentBreadcrumb}
            bgColor="bg-white"
          />
          <ModuleContentModule dataParams={dataParams} />;
        </div>
      </div>

      <FooterCredit />
    </BaseLayout>
  );
};

export default MyStudyModulePage;
