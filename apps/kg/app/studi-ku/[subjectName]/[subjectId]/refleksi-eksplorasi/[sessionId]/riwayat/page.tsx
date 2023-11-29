import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../../components';
import StudyPlanAssigmentModule from '../../../../../../../modules/mystudy/assignment';
import FooterCredit from '../../../../../../../components/footer/footer-credit/footer-credit';
import { RiwayatRefleksiEksplorasiModule } from '../../../../../../../modules/mystudy/refleksi-eksplorasi/riwayat/module';

type TParams = {
  params: {
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export async function generateMetadata({ params }: TParams): Promise<Metadata> {
  const { subjectName } = params;

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )} - Tugas`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const RiwayatRefleksiEkspolrasiPage = ({ params }: TParams): ReactElement => {
  const { subjectName, subjectId, sessionId } = params;
  console.log(sessionId);

  const dataParams = { subjectName, subjectId, sessionId };

  console.log(subjectName, subjectId);

  const studyAssigmentBreadcrumb = [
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
      name: 'Refleksi Eksplorasi',
      link: `/studi-ku/${subjectName}/${subjectId}/refleksi-eksplorasi/${sessionId}`,
    },
    {
      name: 'Riwayat Refleksi Eksplorasi',
      link: `/studi-ku/${subjectName}/${subjectId}/refleksi-eksplorasi/${sessionId}/riwayat`,
    },
  ];
  return (
    <BaseLayout title="Tugas">
      <BreadCrumb items={studyAssigmentBreadcrumb} bgColor="bg-neutral-50" />
      <RiwayatRefleksiEksplorasiModule dataParams={dataParams} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default RiwayatRefleksiEkspolrasiPage;
