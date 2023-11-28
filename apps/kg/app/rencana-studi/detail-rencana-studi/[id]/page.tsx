
import { BaseLayout } from '../../../../components/layouts/base/section';
import { Metadata, NextPage } from 'next';
import DetailStudyplanModule from '../../../../modules/study-plan/detail-studyplan';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Rencana Studi - Detail Matakuliah',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};


const StudyPlanPage: NextPage =  () => {
  
  return (
    <BaseLayout title="Detail Matakuliah">
      <DetailStudyplanModule />
    </BaseLayout>
  );
};

export default StudyPlanPage;
