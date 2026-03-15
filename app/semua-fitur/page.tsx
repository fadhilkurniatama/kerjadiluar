import { SemuaFiturModule } from '../../modules/semua-fitur/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Semua Fitur',
  description:
    'Platform terpercaya untuk persiapan kerja di luar negeri. Dapatkan pelatihan bahasa, pelatihan keterampilan, dan pendampingan proses hingga penempatan kerja. Wujudkan impian bekerja di luar negeri bersama kami.',
};

const SemuaFiturPage: NextPage = (): ReactElement => {
  return <SemuaFiturModule />;
};

export default SemuaFiturPage;
