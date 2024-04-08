import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../../../components/layouts/base/section';
import { LayoutStartQuiz } from '../../../../../../../../modules/mystudy/quiz/take/Layout';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export async function generateMetadata({ params }: TParams): Promise<Metadata> {
  const { subjectName, subjectId } = params;

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )} - Kuis`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const StartQuizPage = ({ params }: TParams): ReactElement => {
  return (
    <BaseLayout>
      <LayoutStartQuiz params={params} />
    </BaseLayout>
  );
};

export default StartQuizPage;
