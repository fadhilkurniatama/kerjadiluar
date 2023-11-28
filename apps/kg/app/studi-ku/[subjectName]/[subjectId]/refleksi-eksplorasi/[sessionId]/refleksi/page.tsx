import RefleksiModule from '../../../../../../../modules/mystudy/refleksi-eksplorasi/reflesi';
import React from 'react';

interface Params {
  subjectName: string;
  subjectId: string;
  sessionId: string;
}

const Refleksi = ({ params }: { params: Params }) => {
  return (
    <RefleksiModule
      subjectName={params.subjectName}
      subjectId={params.subjectId}
      sectionId={params.sessionId}
    />
  );
};

export default Refleksi;
