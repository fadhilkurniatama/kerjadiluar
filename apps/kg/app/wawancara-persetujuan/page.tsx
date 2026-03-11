import { WawancaraPersetujuanModule } from '../../modules/wawancara-persetujuan/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Jadwal Wawancara & Persetujuan',
  description:
    'Kelola dan pantau semua jadwal wawancara dengan perusahaan mitra. Jangan lewatkan kesempatan emas untuk karir impian Anda.',
};

const WawancaraPersetujuanPage: NextPage = (): ReactElement => {
  return <WawancaraPersetujuanModule />;
};

export default WawancaraPersetujuanPage;
