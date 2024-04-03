'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { QuizScoreModule } from '.';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export const LayoutScoreQuiz = ({ params }: TParams) => {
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
      name: 'Nilai Kuis',
      link: '#',
    },
  ];

  return (
    <>
      <BreadCrumb items={scoreQuizBreadCrumb} />
      <div className="pb-16 px-8 md:px-14 lg:px-16">
        <div className="max-w-[1440px] mx-auto h-[calc(100vh-190px)]">
          <QuizScoreModule id={params.quizId} />
        </div>
      </div>
    </>
  );
};
