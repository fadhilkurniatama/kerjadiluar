import { Metadata, NextPage } from 'next';
import { BaseLayout } from '../../../../components/layouts/base/section';
import { ApplySuccessModule } from '../../../../modules/lowongan-diluar/apply/success';

export const metadata: Metadata = {
  title: 'Lamaran Berhasil Dikirim - Kerjadiluar.id',
  description: 'Lamaran Anda telah berhasil dikirim',
};

const ApplySuccessPage: NextPage = () => {
  return (
    <BaseLayout title="Lamaran Berhasil">
      <ApplySuccessModule />
    </BaseLayout>
  );
};

export default ApplySuccessPage;
