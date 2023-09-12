import { SubmissionContractStudy } from '../../../../modules/study-plan/submission-contract';
import { BaseLayout } from '../../../../components/layouts/base/section';

const SubmissionContractPage = ({ params }: { params: { id: string } }) => {
  const { id } = params;

  return (
    <BaseLayout>
      <SubmissionContractStudy id={id} />
    </BaseLayout>
  );
};

export default SubmissionContractPage;
