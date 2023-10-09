import { FakultasSection } from '../../../modules/rencana-studi/fakultas/index';
import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import Breadcrumb from 'apps/kg-admin/components/breadcrumb/Breadcrumb';
import Button from 'apps/kg-admin/components/button/Button';
import Searchbar from 'apps/kg-admin/components/searchbar/Searchbar';

const FakultasPage = () => {

  const FakultasBreadCrumb = [
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    { name: 'Fakultas', link: '/rencana-studi/fakultas' },
  ];
  
  return <BaseLayout>
    <div className="flex justify-between w-full bg-neutral-100 mb-5 ">
        <h1 className='text-2xl font-bold'>Fakultas</h1>
        <div className="flex gap-x-2">
        <Button plus={true} title="Fakultas" buttonStyle="px-6 bg-blue-base text-white rounded-md"/>
        <Searchbar placeholder="search" />
        </div>
      </div>
    <FakultasSection/>
  </BaseLayout>;
};

export default FakultasPage;
