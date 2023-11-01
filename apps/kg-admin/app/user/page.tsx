'use client';

import Breadcrumb from '../../components/breadcrumb/Breadcrumb';
import Button from '../../components/button/Button';
import Searchbar from '../../components/searchbar/Searchbar';
import BaseLayout from '../../modules/base/BaseLayout';
import { useRouter } from 'next/navigation';
import React from 'react';
import { MahasiswaData } from '../../modules/user/mahasiswa';

const UserMahasiswaPage = () => {
  return (
    <BaseLayout>
      <MahasiswaData />
    </BaseLayout>
  );
};

export default UserMahasiswaPage;
