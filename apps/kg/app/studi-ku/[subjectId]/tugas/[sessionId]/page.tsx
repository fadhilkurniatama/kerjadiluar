import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from 'apps/kg/components';
import StudyPlanAssigmentModule from 'apps/kg/modules/mystudy/assignment';
import { Metadata } from 'next';
import { ReactElement } from 'react';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Kampus Gratis - Studi Ku - Tugas`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const StudyPlanAssigmentPage = (): ReactElement => {
  return (
    <BaseLayout title="Tugas">
      <StudyPlanAssigmentModule />
    </BaseLayout>
  );
};

export default StudyPlanAssigmentPage;
