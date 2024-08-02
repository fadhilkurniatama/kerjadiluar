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
      <div className="w-full bg-neutral-50 px-6 md:px-14 lg:px-16 min-h-[calc(100vh-257px)]">
        <div className="max-w-[1440px] mx-auto bg-white rounded-lg mb-10 pb-10 shadow-sm">
          <StudyPlanAssigmentModule />
        </div>
      </div>
    </BaseLayout>
  );
};

export default StudyPlanAssigmentPage;
