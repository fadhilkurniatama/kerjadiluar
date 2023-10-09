import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import Dropdown from '../../../components/dropdown/Dropdown';
import { namaProgramStudi } from './constant';
import { IconArrowDown } from '../../../components/icons/ic-arrow-down';
import { MataKuliahSection } from '../../../modules/rencana-studi/matakuliah';

const MataKuliahPage = () => {
  const MataKuliahBreadCrumb = [
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    { name: 'Mata Kuliah', link: '/rencana-studi/matakuliah' },
  ];

  return (
    <BaseLayout>
      <Breadcrumb items={MataKuliahBreadCrumb} bgColor="bg-neutral-100" />
      <div className="flex justify-between w-full bg-neutral-100 mb-5 mt-4">
        <Dropdown
          placeholder={namaProgramStudi[0]}
          dataOptions={namaProgramStudi}
          reverse={true}
          textCentre={true}
          icons={<IconArrowDown />}
          shadow={false}
          bold={false}
        />
        <div className="flex gap-x-2 justify-end">
          <Button
            plus={true}
            title="Mata Kuliah"
            buttonStyle="px-6 bg-blue-base text-white rounded-md"
          />
          <Searchbar placeholder="search" />
        </div>
      </div>
      <MataKuliahSection />
    </BaseLayout>
  );
};

export default MataKuliahPage;
