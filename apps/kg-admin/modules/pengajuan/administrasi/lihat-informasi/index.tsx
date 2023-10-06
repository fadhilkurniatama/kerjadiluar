import React from 'react';
import Breadcrumb from '../../../../components/breadcrumb/Breadcrumb';

function LihatInformasiModule() {
  const LihatInformasiAdmBreadCrumb = [
    {
      name: 'Pengajuan Administrasi',
      link: '/pengajuan/administrasi',
    },
    { name: 'Informasi Data Diri', link: 'not-routing' },
  ];
  return <div><Breadcrumb items={LihatInformasiAdmBreadCrumb} /></div>;
}

export default LihatInformasiModule;
