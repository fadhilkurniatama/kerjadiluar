import { BaseLayout } from '../../../../../../../../../components/layouts/base/section';
import { QuizHistoryModule } from '../../../../../../../../../modules/mystudy/quiz/riwayat';

type TParams = {
  params: {
    quizId: string;
  };
};

const HistoryQuizPage = ({ params }: TParams) => {
  return (
    <BaseLayout>
      <div className="bg-neutral-50 pb-8 px-8 md:px-14  lg:px-16 ">
        <div className="max-w-[1440px] mx-auto h-[calc(100vh-190px)]">
          <QuizHistoryModule id={params.quizId} />
        </div>
      </div>
    </BaseLayout>
  );
};

export default HistoryQuizPage;
