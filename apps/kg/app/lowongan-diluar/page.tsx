import { BaseLayout } from '../../components';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import { LowonganDiluarModule } from '../../modules/lowongan-diluar/module';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Lowongan Kerja Jepang & Korea',
  description:
    'Temukan peluang karir terbaik di Jepang dan Korea. Cari lowongan kerja luar negeri, lamar sekarang dan raih impianmu bersama Kerjadiluar!',
};

const LowonganDiluarPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <LowonganDiluarModule />
    </BaseLayout>
  );
};

export default LowonganDiluarPage;
