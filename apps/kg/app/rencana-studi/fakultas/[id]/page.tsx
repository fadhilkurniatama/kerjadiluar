import { StudyProgram } from '../../../../modules/study-plan/study-program';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { NextPage } from 'next';
import { ReactElement } from 'react';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { studyProgramBreadCumbs } from '../../../../utils/constantAdministrations';

const FacultyPage = ({ params }: { params: { id: string } }): ReactElement => {
  const { id } = params;
  return (
    <BaseLayout title="Pilih Program Studi">
      <BreadCrumb bgColor="bg-white" items={studyProgramBreadCumbs} />
      <StudyProgram id={id} />
    </BaseLayout>
  );
};

export default FacultyPage;
