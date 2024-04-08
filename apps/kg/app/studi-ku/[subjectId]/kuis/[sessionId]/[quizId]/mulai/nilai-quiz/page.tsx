import { Metadata } from 'next';
import { ReactElement } from 'react';
import { BaseLayout } from '../../../../../../../../../components/layouts/base/section';
import { LayoutScoreQuiz } from '../../../../../../../../../modules/mystudy/quiz/score/Layout';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export async function generateMetadata({ params }: TParams): Promise<Metadata> {
  // read route params
  const { subjectName, subjectId } = params;

  // // fetch data
  // const response = await subjectDetailsGetRequest(subjectId);
  // console.log(response);

  // // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `Kampus Gratis - Studi Ku - ${decodeURIComponent(
      subjectName.replace(/\+/g, ' ')
    )} - Kuis`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

const ScoreQuizPage = ({ params }: TParams): ReactElement => {
  return (
    <BaseLayout>
      <LayoutScoreQuiz params={params} />
    </BaseLayout>
  );
};

export default ScoreQuizPage;
