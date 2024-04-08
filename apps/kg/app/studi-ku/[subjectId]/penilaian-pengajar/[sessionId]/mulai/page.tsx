'use client';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../../../../../../components';
import React from 'react';
import PenilaianPengajarStartModule from '../../../../../../../modules/mystudy/teacher-assessment/assessment';

type TParams = {
  params: {
    subjectName: string;
    subjectId: string;
  };
};
const Mulai = ({ params }: TParams) => {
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
      name: decodeURIComponent(subjectName.replace(/\+/g, ' ')),
      link: `/studi-ku/${subjectName}/${subjectId}`,
    },
    {
      name: 'Penilaian Pengajar',
      link: '/studi-ku/penilaian-pengajar',
    },
  ];
  return (
    <BaseLayout>
      <BreadCrumb items={constantPenilaian} />
      <div>
        <PenilaianPengajarStartModule />
      </div>
    </BaseLayout>
  );
};

export default Mulai;
