import React from 'react';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';
import PrivateInformation from './private-information';
import JobInformation from './job-information';
import FileInformation from './file-information';
import Button from '../../../../components/button/Button';

function LihatInformasiModule() {
  const LihatInformasiAdmBreadCrumb = [
    {
      name: 'Pengajuan Administrasi',
      link: '/pengajuan/administrasi',
    },
    { name: 'Informasi Data Diri', link: 'not-routing' },
  ];
  return (
    <div>
      <Breadcrumb
        items={LihatInformasiAdmBreadCrumb}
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
            buttonStyle="flex items-center justify-center bg-success-500 w-full px-5 rounded-[8px] text-white"
          >
            Setujui
          </Button>
          <Button
            plus={false}
            buttonStyle="flex items-center justify-center bg-warning-500 w-full px-3 rounded-[8px] text-white"
          >
            Tolak
          </Button>
        </div>
      </div>
    </div>
  );
}

export default LihatInformasiModule;
