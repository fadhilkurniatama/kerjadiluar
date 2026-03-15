import { SolusiLengkapModule } from '../../modules/solusi-lengkap/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Solusi Lengkap',
  description:
    'Panduan lengkap dari pendaftaran hingga keberangkatan menuju karir impian Anda bersama Kerjadiluar.',
};

const SolusiLengkapPage: NextPage = (): ReactElement => {
  return <SolusiLengkapModule />;
};

export default SolusiLengkapPage;
