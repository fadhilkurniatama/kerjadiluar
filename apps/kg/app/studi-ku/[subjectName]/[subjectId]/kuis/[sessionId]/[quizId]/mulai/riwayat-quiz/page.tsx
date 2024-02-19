import { LayoutHistoryQuiz } from '../../../../../../../../../modules/mystudy/quiz/riwayat/Layout';
import { BaseLayout } from '../../../../../../../../../components/layouts/base/section';
import { Metadata } from 'next';
import FooterCredit from '../../../../../../../../../components/footer/footer-credit/footer-credit';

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

const HistoryQuizPage = ({ params }: TParams) => {
  return (
    <BaseLayout>
      <LayoutHistoryQuiz params={params} />
      <FooterCredit />
    </BaseLayout>
  );
};

export default HistoryQuizPage;
