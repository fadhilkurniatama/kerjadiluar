'use client';

import { TQuizHistoryData } from '../../../../types/quiz';
import { useGetQuizHistoryById } from '../../../../hooks/mystudy/quiz/hook';
import { FC, ReactElement } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { HistoryCard } from './HistoryCard';
import Link from 'next/link';

type Props = {
  id: string;
};

export const QuizHistoryModule: FC<Props> = ({ id }): ReactElement => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const totalQuestion = searchParams.get('total_question');
  const { data } = useGetQuizHistoryById(id);

  const dataQuizHistories = data?.data?.history_data as TQuizHistoryData[];
  const prevPath = pathname.replace('/riwayat-quiz', '');

  return (
    <div className="w-[90%] md:w-[85%] min-h-screen mx-auto my-20">
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {dataQuizHistories?.map((historyData, index) => (
          <HistoryCard key={index} dataQuizHistory={historyData} />
        ))}
      </section>
      <div className="w-full flex justify-center mt-9">
        <Link
          href={`${prevPath}?total_question=${totalQuestion}`}
          className="w-full md:w-1/4 mx-auto"
        >
          {data?.data?.remaining_attempt > 0 && (
            <button className="w-full bg-primary-500 py-4 rounded-lg text-base font-bold text-white">
              Coba Kembali (Sisa {data?.data?.remaining_attempt})
            </button>
          )}
        </Link>
      </div>
    </div>
  );
};
