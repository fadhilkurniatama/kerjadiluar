'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { QuizHistoryModule } from '.';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export const LayoutHistoryQuiz = ({ params }: TParams) => {
  const scoreQuizBreadCrumb = [
    {
      name: 'Beranda',
      link: '/',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
    {
      name: decodeURIComponent(params.subjectName.replace(/\+/g, ' ')),
      link: `/studi-ku/${params.subjectName}/${params.subjectId}`,
    },
    {
      name: 'Kuis',
      link: `/studi-ku/${params.subjectName}/${params.subjectId}/kuis/${params.sessionId}`,
    },
    {
      name: 'Riwayat Kuis',
      link: '#',
    },
  ];

  return (
    <>
      <BreadCrumb bgColor="bg-neutral-50" items={scoreQuizBreadCrumb} />
      <div className="bg-neutral-50 pb-8 px-8 md:px-14  lg:px-16 ">
        <div className="max-w-[1440px] mx-auto min-h-[calc(100vh-190px)]">
          <QuizHistoryModule id={params.quizId} />
        </div>
      </div>
    </>
  );
};
