import { QuizScoreModule } from '../../../../../../../../../modules/mystudy/quiz/score';
import { BaseLayout } from '../../../../../../../../../components/layouts/base/section';
import { ReactElement } from 'react';
import { LayoutScoreQuiz } from '../../../../../../../../../modules/mystudy/quiz/score/Layout';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

const ScoreQuizPage = ({ params }: TParams): ReactElement => {
  return (
    <BaseLayout>
      <LayoutScoreQuiz params={params} />
    </BaseLayout>
  );
};

export default ScoreQuizPage;
