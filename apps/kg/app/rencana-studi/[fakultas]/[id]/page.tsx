import { StudyProgram } from '../../../../modules/study-plan/study-program';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { studyProgramBreadCumbs } from '../../../../utils/constantAdministrations';

const FacultyPage = ({
  params,
}: {
  params: { id: string; fakultas: string };
}): ReactElement => {
  const { id, fakultas } = params;
  return (
    <BaseLayout title="Pilih Program Studi">
      <BreadCrumb bgColor="bg-neutral-50" items={studyProgramBreadCumbs} />
      <StudyProgram id={id} fakultas={fakultas} />
    </BaseLayout>
  );
};

export default FacultyPage;
