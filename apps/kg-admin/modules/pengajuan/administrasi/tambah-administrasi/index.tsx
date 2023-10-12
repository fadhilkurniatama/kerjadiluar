import React from 'react';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';
import PrivateInformation from './private-information';
import JobInformation from './job-information';
import FileInformation from './file-information';

const TambahAdministrasiModule = () => {
    const TambahInformasiAdmBreadCrumb = [
        {
          name: 'Pengajuan Administrasi',
          link: '/pengajuan/administrasi',
        },
        { name: 'Tambah Data Diri', link: 'not-routing' },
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
    </div>
  );
};

export default TambahAdministrasiModule;
