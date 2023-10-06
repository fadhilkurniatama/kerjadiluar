import { QuizScoreModule } from '../../../../../../../../../modules/mystudy/quiz/score';
import { BaseLayout } from '../../../../../../../../../components/layouts/base/section';
import { ReactElement } from 'react';

type TParams = {
  params: {
    quizId: string;
  };
};

const ScoreQuizPage = ({ params }: TParams): ReactElement => {
  return (
    <BaseLayout>
      <div className="bg-neutral-50 pb-8 px-8 md:px-14  lg:px-16 ">
        <div className="max-w-[1440px] mx-auto h-[calc(100vh-190px)]">
          <QuizScoreModule id={params.quizId} />
        </div>
      </div>
    </BaseLayout>
  );
};

export default ScoreQuizPage;
