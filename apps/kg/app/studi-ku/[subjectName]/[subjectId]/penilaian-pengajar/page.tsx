'use client';
import { BaseLayout } from '../../../../../components';
import React, { ReactElement } from 'react';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import PenilaianPengajarModule from '../../../../../modules/mystudy/teacher-assessment';
type TParams = {
  params: {
    subjectName: string;
    subjectId: string;
  };
};
const PenilaianPengajarPage = ({ params }: TParams): ReactElement => {
  const { subjectName, subjectId } = params;

  const constantPenilaian = [
    {
      name: 'Beranda',
      link: '/beranda',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
    {
      name: 'Mata Kuliah',
      link: `/studiku-ku/${subjectName}/${subjectId}`,
    },
    {
      name: 'Penilaian Pengajar',
      link: '/studi-ku/penilaian-pengajar',
    },
  ];
  return (
    <BaseLayout title="studi-ku">
      <BreadCrumb items={constantPenilaian} />
      <div className="bg-neutral-50">
        <PenilaianPengajarModule />
      </div>
    </BaseLayout>
  );
};

export default PenilaianPengajarPage;
