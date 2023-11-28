import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../components/layouts/base/section';
import { Metadata, NextPage } from 'next';
import { studyPlanBreadCumbs } from '../../utils/constantAdministrations';
import { ChoiceFaculty } from '../../modules/study-plan/choice-faculty';
import { RencanaStudiModule } from '../../modules/rencana-studi';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Rencana Studi - Fakultas',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const StudyPlanPage: NextPage = () => {
  return (
    <BaseLayout title="Pilih Fakultas">
      <BreadCrumb bgColor="bg-neutral-50" items={studyPlanBreadCumbs} />
      {/* <ChoiceFaculty /> */}
      <RencanaStudiModule />
    </BaseLayout>
  );
};

export default StudyPlanPage;
