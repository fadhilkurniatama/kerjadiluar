'use client';
import { FC, ReactElement } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import BaseLayout from '../../../../../modules/base/BaseLayout';
import Breadcrumb from '../../../../../components/breadcrumb/Breadcrumb';

const LihatBerkas: FC = (): ReactElement => {
  const userAdminPageBC = [
    {
      name: 'User',
      link: 'not-routing',
    },
    {
      name: 'Admin',
      link: '/user/Mahasiswa',
    },
    {
      name: 'Lihat Berkas',
      link: '/user/berkas',
    },
  ];
  return (
    <ErrorBoundary fallback={<>Error was happenned</>}>
      <BaseLayout>
        <Breadcrumb items={userAdminPageBC} />
        <LihatBerkas />
      </BaseLayout>
    </ErrorBoundary>
  );
};

export default LihatBerkas;
