import { CaraDaftarModule } from '../../modules/cara-daftar/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Cara Daftar',
  description:
    'Panduan lengkap cara daftar di Kerjadiluar.id. Ikuti 8 langkah mudah dari pendaftaran hingga penempatan kerja di Jepang.',
};

const CaraDaftarPage: NextPage = (): ReactElement => {
  return <CaraDaftarModule />;
};

export default CaraDaftarPage;
