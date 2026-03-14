import { WawancaraDetailModule } from '../../../modules/wawancara-persetujuan/detail';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Detail Wawancara',
  description: 'Detail informasi jadwal wawancara dengan perusahaan mitra.',
};

interface WawancaraDetailPageProps {
  params: {
    id: string;
  };
}

const WawancaraDetailPage: NextPage<WawancaraDetailPageProps> = ({
  params,
}): ReactElement => {
  return <WawancaraDetailModule id={params.id} />;
};

export default WawancaraDetailPage;
