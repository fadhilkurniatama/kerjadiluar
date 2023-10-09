import { FakultasSection } from '../../../modules/rencana-studi/fakultas/index';
import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import Breadcrumb from 'apps/kg-admin/components/breadcrumb/Breadcrumb';
import Button from 'apps/kg-admin/components/button/Button';
import Searchbar from 'apps/kg-admin/components/searchbar/Searchbar';

const MataKuliahPage = () => {

  const MataKuliahBreadCrumb = [
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    { name: 'Mata Kuliah', link: '/rencana-studi/matakuliah' },
  ];
  
  return <BaseLayout>
    <div className="flex justify-between w-full bg-neutral-100 mb-5 ">
        <Breadcrumb items={MataKuliahBreadCrumb} bgColor="bg-neutral-100" />
        <div className="flex gap-x-2 w-full">
        <Button plus={true} title="Mata Kuliah" buttonStyle="px-6 bg-blue-base text-white rounded-md"/>
        <Searchbar placeholder="search" />
        </div>
      </div>
    <FakultasSection/>
  </BaseLayout>;
};

export default MataKuliahPage;
