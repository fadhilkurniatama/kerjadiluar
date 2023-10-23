import React from 'react';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';
import PrivateInformation from './private-information';
import JobInformation from './job-information';
import FileInformation from './file-information';
import Button from '../../../../components/button/Button';

const TambahAdministrasiModule = () => {
  const TambahInformasiAdmBreadCrumb = [
    {
      name: 'Pengajuan Administrasi',
      link: '/pengajuan/administrasi',
    },
    { name: 'Tambah Administrasi Mahasiswa', link: 'not-routing' },
  ];
  return (
    <div>
      <Breadcrumb
        items={TambahInformasiAdmBreadCrumb}
        bgColor="bg-neutral-100"
      />
      <div className="mt-10 mb-5">
        <PrivateInformation />
        <JobInformation />
        <FileInformation />
      </div>
      <div className="flex justify-end w-full items-center">
        <div className="flex gap-3 h-10">
          <Button
            plus={false}
            buttonStyle="flex items-center justify-center bg-transparent border-[3px] border-primary-base w-full px-5 rounded-[8px] text-primary-base"
          >
            Batal
          </Button>
          <Button
            plus={false}
            buttonStyle="flex items-center justify-center bg-primary-base px-3 w-full rounded-[8px] text-white"
          >
            Tambah
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TambahAdministrasiModule;
