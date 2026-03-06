import { PanduanModule } from '../../modules/panduan/landing';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Panduan',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const PanduanPage: NextPage = (): ReactElement => {
  return <PanduanModule />;
};

export default PanduanPage;
