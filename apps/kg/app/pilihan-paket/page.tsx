import { PilihPaketModule } from '../../modules/pilihan-paket/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Pilihan Paket',
  description:
    'Pilih paket yang sesuai dengan pengalaman dan kesiapanmu. Dari paket gratis hingga intensif bagi skilled worker — kami bantu sampai kamu tembus kerja di Jepang.',
};

const PilihPaketPage: NextPage = (): ReactElement => {
  return <PilihPaketModule />;
};

export default PilihPaketPage;
