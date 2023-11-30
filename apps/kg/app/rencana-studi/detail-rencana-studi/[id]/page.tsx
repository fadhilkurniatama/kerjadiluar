
import DetailStudyplanModule from '../../../../modules/rencana-studi/detail-rencana-studi';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { Metadata } from 'next';

import { ReactElement } from 'react';
import FooterCredit from '../../../../components/footer/footer-credit/footer-credit';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Rencana Studi - Detail Matakuliah',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};


const DetailStudyPlanPage = ({ params }: { params: { id: string } }): ReactElement => {
  const { id } = params;
  return (
    <BaseLayout title="Detail Matakuliah">
      <DetailStudyplanModule id={id} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default DetailStudyPlanPage;
