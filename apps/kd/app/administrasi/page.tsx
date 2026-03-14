import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../components';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Administrasi',
  description: 'Kelola data pribadi, keluarga, dan dokumen Anda',
};

const AdministrationPage: NextPage = (): ReactElement => {
  return (
    <BaseLayout title="Administrasi">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Administrasi</h1>
        <p className="mt-2 text-gray-500">Halaman administrasi akan segera tersedia.</p>
      </div>
    </BaseLayout>
  );
};

export default AdministrationPage;
