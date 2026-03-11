import { VisaIzinTinggalModule } from '../../modules/visa-izin-tinggal/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Visa & Izin Tinggal',
  description:
    'Layanan pengurusan visa dan izin tinggal untuk bekerja, belajar, atau tinggal di luar negeri dengan proses yang mudah dan terpercaya.',
};

const VisaIzinTinggalPage: NextPage = (): ReactElement => {
  return <VisaIzinTinggalModule />;
};

export default VisaIzinTinggalPage;
