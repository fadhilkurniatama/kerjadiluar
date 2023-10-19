import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../components/layouts/base/section';
import { StudyProgram } from '../../../modules/study-plan/study-program';
import { studyProgramBreadCumbs } from '../../../utils/constantAdministrations';

const FacultyPage = ({ params }: { params: { id: string } }): ReactElement => {
  const { id } = params;
  return (
    <BaseLayout title="Pilih Program Studi">
      <BreadCrumb bgColor="bg-neutral-50" items={studyProgramBreadCumbs} />
      <StudyProgram id={id} />
    </BaseLayout>
  );
};

export default FacultyPage;
