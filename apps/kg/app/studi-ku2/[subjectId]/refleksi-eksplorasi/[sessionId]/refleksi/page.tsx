import RefleksiModule from '../../../../../../../modules/mystudy/refleksi-eksplorasi/refleksi';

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
      sessionId={params.sessionId}
    />
  );
};

export default Refleksi;
