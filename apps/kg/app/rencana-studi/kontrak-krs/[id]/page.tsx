import { SubmissionContractStudy } from '../../../../modules/study-plan/submission-contract';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { studyContractBreadCumbs } from '../../../../utils/constantAdministrations';

const SubmissionContractPage = ({ params }: { params: { id: string } }) => {
  const { id } = params;

  return (
    <BaseLayout>
      <BreadCrumb bgColor="bg-neutral-50" items={studyContractBreadCumbs} />
      <SubmissionContractStudy id={id} />
    </BaseLayout>
  );
};

export default SubmissionContractPage;
