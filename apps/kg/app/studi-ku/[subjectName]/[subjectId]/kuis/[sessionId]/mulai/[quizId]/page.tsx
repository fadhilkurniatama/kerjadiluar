import { BaseLayout } from '../../../../../../../../components/layouts/base/section';
import { ReactElement } from 'react';
import { LayoutStartQuiz } from '../../../../../../../../modules/mystudy/quiz/take/Layout';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

const StartQuizPage = ({ params }: TParams): ReactElement => {
  return (
    <BaseLayout>
      <LayoutStartQuiz params={params} />
    </BaseLayout>
  );
};

export default StartQuizPage;
