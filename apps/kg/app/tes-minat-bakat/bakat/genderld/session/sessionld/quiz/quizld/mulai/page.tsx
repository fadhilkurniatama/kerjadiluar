import { QuizTakeModule } from '@kampus-gratis/apps/kg/modules/try-out/take';
import { BaseLayout } from 'apps/kg/components';
import { Metadata } from 'next';
import { ReactElement } from 'react';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Kuis Try Out - Mulai Try Out`,
    description:
      'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  };
}

const StartQuizPage = (): ReactElement => {
  return (
    <BaseLayout>
      <QuizTakeModule />
    </BaseLayout>
  );
};

export default StartQuizPage;
