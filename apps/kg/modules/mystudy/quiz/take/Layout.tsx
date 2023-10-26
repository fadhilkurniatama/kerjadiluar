'use client';

import { QuizTakeModule } from '.';
import { QuizTakeBreadCrumb } from './BreadCrumb';
import { PopUpQuit } from './PopUpQuit';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export const LayoutStartQuiz = ({ params }: TParams) => {
  return (
    <>
      <QuizTakeBreadCrumb params={params} />
      <div className="bg-neutral-50 pb-8 px-8 md:px-14  lg:px-16 ">
        <div className="max-w-[1440px] mx-auto h-[calc(100vh-190px)]">
          <PopUpQuit />
          <QuizTakeModule id={params.quizId} />
        </div>
      </div>
    </>
  );
};
