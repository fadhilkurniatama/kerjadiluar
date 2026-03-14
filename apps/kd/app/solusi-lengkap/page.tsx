import { SolusiLengkapModule } from '../../modules/solusi-lengkap/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Solusi Lengkap',
  description:
    'Panduan lengkap dari pendaftaran hingga keberangkatan menuju karir impian Anda bersama Kampus Gratis.',
};

const SolusiLengkapPage: NextPage = (): ReactElement => {
  return <SolusiLengkapModule />;
};

export default SolusiLengkapPage;
