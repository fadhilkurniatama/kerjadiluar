import { LayoutHistoryQuiz } from '../../../../../../../../../modules/mystudy/quiz/riwayat/Layout';
import { BaseLayout } from '../../../../../../../../../components/layouts/base/section';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

const HistoryQuizPage = ({ params }: TParams) => {
  return (
    <BaseLayout>
      <LayoutHistoryQuiz params={params} />
    </BaseLayout>
  );
};

export default HistoryQuizPage;
