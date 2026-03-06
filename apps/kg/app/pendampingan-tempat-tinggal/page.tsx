import { PendampinganTempatTinggalModule } from '../../modules/pendampingan-tempat-tinggal/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Pendampingan Tempat Tinggal',
  description:
    'Layanan pendampingan tempat tinggal di Jepang. Temukan asrama, apartemen, dan share house dengan fasilitas lengkap dan harga terjangkau.',
};

const PendampinganTempatTinggalPage: NextPage = (): ReactElement => {
  return <PendampinganTempatTinggalModule />;
};

export default PendampinganTempatTinggalPage;
