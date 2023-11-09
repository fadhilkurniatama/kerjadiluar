'use client';

import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import BaseLayout from '../../../modules/base/BaseLayout';

import React from 'react';
import { DosenData } from '../../../modules/user/dosen';
import { useRouter } from 'next/navigation';

const UserAdminPage = () => {
  const router = useRouter();

  const userAdminPageBC = [
    {
      name: 'User',
      link: 'not-routing',
    },
    {
      name: 'Dosen',
      link: '/user/dosen',
    },
  ];
  return (
    <BaseLayout>
      <div className="flex justify-between mb-10">
        <Breadcrumb items={userAdminPageBC} />
        <div className="flex">
          <Button
            plus={true}
            buttonStyle="flex items-center place-items-center justify-center bg-blue-base w-full px-3 rounded text-white"
            onClick={() => router.push('/user/tambah-user')}
          >
            Pengguna
          </Button>
          <Searchbar placeholder="Cari Pengguna" onChange={() => ''} />
        </div>
      </div>
      <DosenData />
    </BaseLayout>
  );
};

export default UserAdminPage;
