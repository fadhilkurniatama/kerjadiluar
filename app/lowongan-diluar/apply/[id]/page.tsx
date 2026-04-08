import { BaseLayout } from '../../../../components';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import FooterCredit from '../../../../components/footer/footer-credit/footer-credit';
import { ApplyLowonganModule } from '../../../../modules/lowongan-diluar/apply/module';

export const metadata: Metadata = {
  title: 'Lamar Pekerjaan - Kerjadiluar',
  description: 'Lamar pekerjaan di Jepang dan Korea Selatan',
};

const ApplyLowonganPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <ApplyLowonganModule />
      <FooterCredit />
    </BaseLayout>
  );
};

export default ApplyLowonganPage;
