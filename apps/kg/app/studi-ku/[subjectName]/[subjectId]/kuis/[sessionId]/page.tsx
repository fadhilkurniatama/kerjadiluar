import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { BaseLayout } from '../../../../../../components/layouts/base/section';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import { QuizModule } from '../../../../../../modules/mystudy/quiz';
import FooterCredit from '../../../../../../components/footer/footer-credit/footer-credit';

type TParams = {
  params: {
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export const metadata: Metadata = {
  title: 'Kampus Gratis - Kuiz',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const QuizPage = ({ params }: TParams): ReactElement => {
  const { subjectName, subjectId, sessionId } = params;

  const quizBreadCumbs = [
    {
      name: 'Beranda',
      link: '/beranda',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
    {
      name: decodeURIComponent(subjectName.replace(/\+/g, ' ')),
      link: `/studi-ku/${subjectName}/${subjectId}`,
    },
    {
      name: 'Kuis',
      link: '#',
    },
  ];

  return (
    <BaseLayout>
      <div className="w-full bg-neutral-50 px-6  md:px-14 lg:px-16">
        <div className="max-w-[1440px] mx-auto bg-white rounded-lg mb-10 pb-10 shadow-sm">
          <BreadCrumb
            bgColor="bg-white "
            className="px-5 mt-10 sm:mt-0"
            items={quizBreadCumbs}
          />

          <div className="max-w-[1440px] mx-auto">
            <QuizModule id={sessionId} />
          </div>
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default QuizPage;
