import { SubmissionContractStudy } from '../../../../modules/study-plan/submission-contract';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { BreadCrumb } from '@kampus-gratis/components/atoms';

const SubmissionContractPage = ({
  params,
}: {
  params: { id: string; id_krs: string };
}) => {
  const { id, id_krs } = params;

  const studyContractBreadCumbs = [
    {
      name: 'Beranda',
      link: '/dashboard',
    },
    {
      name: 'Fakultas',
      link: '/rencana-studi',
    },
    {
      name: 'Program Studi',
      link: `/rencana-studi/${id}`,
    },
    {
      name: 'Kontrak KRS',
      link: `/rencana-studi/${id}/${id_krs}`,
    },
  ];

  return (
    <BaseLayout>
      <BreadCrumb bgColor="bg-neutral-50" items={studyContractBreadCumbs} />
      <SubmissionContractStudy id={id_krs} />
    </BaseLayout>
  );
};

export default SubmissionContractPage;
