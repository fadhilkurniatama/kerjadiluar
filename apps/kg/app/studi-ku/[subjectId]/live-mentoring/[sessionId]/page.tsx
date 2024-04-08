'use client';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from 'apps/kg/components';
import { LiveMentoringModul } from '../../../../../../modules/live-mentoring/module';

export default function LiveMentoringPage({ params }: any) {
  const { subjectName, subjectId, sessionId } = params;

  const studyBreadcrumb = [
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
      name: 'Live Mentoring',
      link: `/studi-ku/${subjectName}/${subjectId}/live-mentoring/${sessionId}`,
    },
  ];
  return (
    <BaseLayout title="Live Mentoring">
      <div>
        <BreadCrumb items={studyBreadcrumb} />
        <div className="w-full  py-5 md:px-8 lg:px-[60px] min-h-[calc(100vh-140px)] bg-white">
          <LiveMentoringModul sessionId={params.sessionId} />
        </div>
      </div>
    </BaseLayout>
  );
}
