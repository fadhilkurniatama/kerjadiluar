'use client';

import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import EmptyState from 'apps/kg/components/empty-state';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { useGetQuizHistoryById } from '../../../../hooks/mystudy/quiz/hook';
import { TQuizHistoryData } from '../../../../types/quiz';
import { HistoryCard } from './HistoryCard';

type Props = {
  id: string;
};

export const QuizHistoryModule: FC<Props> = ({ id }): ReactElement => {
  const params = useParams();

  const { data, isLoading } = useGetQuizHistoryById(id);

  const dataQuizHistories = data?.data?.history_data as TQuizHistoryData[];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!data?.data) return <EmptyState text="Oops! Belum ada riwayat kuis" />;

  return (
    <div className="w-[90%] md:w-[85%] min-h-screen mx-auto my-20">
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {dataQuizHistories?.reverse().map((historyData, index) => (
          <HistoryCard
            key={index}
            dataQuizHistory={historyData}
            index={index}
          />
        ))}
      </section>
      <div className="w-full flex justify-center mt-9">
        <Link
          href={`/studi-ku/${params.subjectName}/${params.subjectId}/kuis/${params.sessionId}/${id}`}
          className="w-full md:w-1/4 mx-auto"
        >
          <button className="w-full bg-primary-500 py-4 rounded-lg text-base font-bold text-white">
            Kembali (Sisa {data?.data?.remaining_attempt})
          </button>
        </Link>
      </div>
    </div>
  );
};
