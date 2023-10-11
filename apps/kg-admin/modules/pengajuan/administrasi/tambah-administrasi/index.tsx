import React from 'react';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';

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
    </div>
  );
};

export default TambahAdministrasiModule;
