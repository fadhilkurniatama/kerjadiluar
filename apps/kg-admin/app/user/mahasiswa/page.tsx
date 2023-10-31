'use client';

import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import BaseLayout from '../../../modules/base/BaseLayout';
import { useRouter } from 'next/navigation';
import React from 'react';
import { MahasiswaData } from '../../../modules/user/mahasiswa';

const UserMahasiswaPage = () => {
  const mahasiswaPageBC = [
    {
      name: 'User',
      link: 'not-routing',
    },
    {
      name: 'Mahasiswa',
      link: '/user/mahasiswa',
    },
  ];

  const router = useRouter();

  return (
    <BaseLayout>
      <div className="flex justify-between mb-10">
        <Breadcrumb items={mahasiswaPageBC} />
        <div className="flex">
          <Button
            plus={true}
            buttonStyle="flex items-center justify-center bg-primary-base w-full px-3 rounded text-white"
            onClick={() => router.push('/user/tambah-user')}
          >
            Pengguna
          </Button>
          <Searchbar placeholder="Cari Pengguna" onChange={() => ''} />
        </div>
      </div>
      <MahasiswaData />
    </BaseLayout>
  );
};

export default UserMahasiswaPage;
