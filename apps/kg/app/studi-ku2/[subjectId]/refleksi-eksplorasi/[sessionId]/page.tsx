import ReflesiEksplorasiModule from '../../../../../../modules/mystudy/refleksi-eksplorasi';
import React from 'react';

interface Params {
  subjectName: string;
  subjectId: string;
  sessionId: string;
}

export default function RefleksiExplorasiPage({ params }: { params: Params }) {
  return (
    <div>
      <ReflesiEksplorasiModule
        subjectName={params.subjectName}
        subjectId={params.subjectId}
        sessionId={params.sessionId}
      />
    </div>
  );
}
