'use client';

import { AdminData } from '../../../modules/user/admin';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import { useRouter } from 'next/navigation';

const UserAdminPage = () => {
  const userAdminPageBC = [
    {
      name: 'User',
      link: 'not-routing',
    },
    {
      name: 'Admin',
      link: '/user/admin',
    },
  ];

  const router = useRouter();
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
      <AdminData />
    </BaseLayout>
  );
};

export default UserAdminPage;
