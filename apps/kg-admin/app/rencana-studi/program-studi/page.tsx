import BaseLayout from '../../../modules/base/BaseLayout';
import React from 'react';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import { ProgramStudiSection } from '../../../modules/rencana-studi/programstudi';
import Dropdown from '../../../components/dropdown/Dropdown';
import { namaFakultas } from './constant';
import { IconArrowDown } from '../../../components/icons/ic-arrow-down';

const ProgramStudiPage = () => {
  const ProgramStudiBreadCrumb = [
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    { name: 'Program Studi', link: '/rencana-studi/program-studi' },
  ];

  return (
    <BaseLayout>
      <Breadcrumb items={ProgramStudiBreadCrumb} bgColor="bg-neutral-100" />
      <div className="flex justify-between w-full bg-neutral-100 mb-5 mt-4">
        <Dropdown
          placeholder={namaFakultas[0]}
          dataOptions={namaFakultas}
          reverse={true}
          textCentre={true}
          icons={<IconArrowDown />}
          shadow={false}
          bold={false}
        />
        <div className="flex gap-x-2 justify-end">
          <Button
            plus={true}
            title="Prodi"
            buttonStyle="px-6 bg-blue-base text-white rounded-md"
          />
          <Searchbar placeholder="search" />
        </div>
      </div>
      <ProgramStudiSection />
    </BaseLayout>
  );
};

export default ProgramStudiPage;
