
import { BaseLayout } from '../../../../components/layouts/base/section';
import { Metadata, NextPage } from 'next';
import DetailStudyplanModule from '../../../../modules/study-plan/detail-studyplan';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Rencana Studi - Detail Matakuliah',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};


const DetailStudyPlanPage = ({ params }: { params: { id: string } }): ReactElement => {
  const { id } = params;
  return (
    <BaseLayout title="Detail Matakuliah">
      <DetailStudyplanModule id={id} />
    </BaseLayout>
  );
};

export default DetailStudyPlanPage;
