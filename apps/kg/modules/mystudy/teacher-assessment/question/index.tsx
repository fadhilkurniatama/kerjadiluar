import React, { useState } from 'react';

import { useGetQuizTeacherAssessment } from '../../../../hooks/mystudy/teacher-assesment/hooks';
import { useParams } from 'next/navigation';

import Image, { StaticImageData } from 'next/image';
import Quiz from '../component/multipleoption';

const PenilaianPengajarStartModule = () => {
  const params = useParams();
  const { subjectName, subjectId, sessionId } = params;
  console.log(params);
  const { data } = useGetQuizTeacherAssessment(subjectId, sessionId);
  // console.log(data);

  return (
    <div className="flex flex-col px-[80px]">
      <div className="bg-[#E1F0FA] flex px-5 py-5 gap-2 rounded-md mt-10">
        <Image
          src={data?.data?.teacher?.avatar as unknown as StaticImageData}
          alt="foto"
          width={30}
          height={30}
          className="rounded-full"
        />
        <div>
          <h1>Neneng Rohaye</h1>
          <p className="text-xs text-slate-500">Pengajar</p>
        </div>
      </div>
      <Quiz />
    </div>
  );
};

export default PenilaianPengajarStartModule;
