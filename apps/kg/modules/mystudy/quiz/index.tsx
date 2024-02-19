'use client';

import { TQuizData } from 'apps/kg/types/quiz';
import { useParams } from 'next/navigation';
import { useGetQuizList } from '../../../hooks/mystudy/quiz/hook';

export const QuizModule = () => {
  const { subjectId, sessionId } = useParams();

  const { data } = useGetQuizList(subjectId as string, sessionId as string);

  const quizList: TQuizData = data?.data;

  return (
    <div className="max-w-[1440px] mx-auto w-full min-h-(calc(100vh-257px)) mt-8 px-8">
      <div className="flex flex-col gap-y-[18px]">
        <h1 className="text-4xl font-semibold">Quiz</h1>
        <p className="text-md font-normal text-neutral-500">
          Pertemuan {quizList?.detail?.session_no}
        </p>
      </div>
    </div>
  );
};
