import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../components';
import { AdministrasiModule } from '@/modules/administrasi/module';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Administrasi',
  description: 'Kelola data pribadi, keluarga, dan dokumen Anda',
};

const AdministrationPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout>
      <AdministrasiModule />
    </BaseLayout>
  );
};

export default AdministrationPage;
