import { AdministrationModule } from '../../modules/administration/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Administrasi',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const AdministrationPage: NextPage = (): ReactElement => {
  return <AdministrationModule />;
};

export default AdministrationPage;
