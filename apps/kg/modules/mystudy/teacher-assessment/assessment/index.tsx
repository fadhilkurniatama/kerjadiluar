import { useParams } from 'next/navigation';
import { useGetQuizTeacherAssessment } from '../../../../hooks/mystudy/teacher-assesment/hooks';

import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import Avatar from 'react-avatar';
import QuizComponent from '../component/question2';

const PenilaianPengajarStartModule = () => {
  const params = useParams();
  const { subjectName, subjectId, sessionId } = params;
  console.log(params);
  const { data, isLoading } = useGetQuizTeacherAssessment(subjectId, sessionId);
  console.log(data?.data?.questions);

  const AssessmentQuestion = data?.data?.questions;

  return (
    <div className="flex flex-col px-[80px] mb-10">
      <div className="bg-[#E1F0FA] flex px-5 py-5 gap-2 rounded-md mt-10 mb-4">
        {data?.data?.teacher?.avatar ? (
          <Image
            src={data?.data?.teacher?.avatar || ''}
            alt="placeholder"
            width={40}
            height={40}
            className="rounded-full"
          />
        ) : (
          <Avatar
            name={data?.data?.teacher?.full_name}
            size="40"
            round={true}
          />
        )}
        <div>
          <h1>{data?.data?.teacher?.full_name}</h1>
          <p className="text-xs text-slate-500">Pengajar</p>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <QuizComponent questions={AssessmentQuestion} />
      )}
    </div>
  );
};

export default PenilaianPengajarStartModule;
