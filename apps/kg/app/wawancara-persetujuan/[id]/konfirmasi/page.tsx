import { WawancaraKonfirmasiModule } from '../../../../modules/wawancara-persetujuan/konfirmasi';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Konfirmasi Kehadiran Wawancara',
  description: 'Konfirmasi kehadiran Anda untuk jadwal wawancara.',
};

interface WawancaraKonfirmasiPageProps {
  params: {
    id: string;
  };
}

const WawancaraKonfirmasiPage: NextPage<WawancaraKonfirmasiPageProps> = ({
  params,
}): ReactElement => {
  return <WawancaraKonfirmasiModule id={params.id} />;
};

export default WawancaraKonfirmasiPage;
