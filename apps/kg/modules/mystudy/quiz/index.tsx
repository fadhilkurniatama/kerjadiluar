'use client';

import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import EmptyState from 'apps/kg/components/empty-state';
import { TQuizData } from 'apps/kg/types/quiz';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { FaCheckCircle } from 'react-icons/fa';
import { FaRegClock } from 'react-icons/fa6';
import { IoCloseCircle } from 'react-icons/io5';
import { MdOutlineAccessTimeFilled } from 'react-icons/md';
import { useGetQuizList } from '../../../hooks/mystudy/quiz/hook';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';

export const QuizModule = () => {
  const { subjectId, sessionId } = useParams();
  const pathname = usePathname();

  const { data, isLoading } = useGetQuizList(
    subjectId as string,
    sessionId as string
  );

  const quizList: TQuizData = data?.data;

  const quizBreadCumbs = [
    ...StudiKuBreadCumbs,
    {
      name: quizList?.detail.subject_name,
      link: `/studi-ku/${subjectId}/kuis`,
    },
    {
      name: `Pertemuan ${quizList?.detail.session_no}`,
      link: `/studi-ku/${subjectId}/kuis/${sessionId}`,
    },
  ];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (quizList?.quizzes.length === 0)
    return <EmptyState text="Oops! Belum ada kuis yang tersedia" />;

  return (
    <>
      <BreadCrumb
        bgColor="bg-white "
        className="px-5 mt-10 sm:mt-0"
        items={quizBreadCumbs}
      />
      <div className="max-w-[1440px] mx-auto w-full min-h-(calc(100vh-257px)) mt-8 px-8 ">
        <div className="w-full justify-start md:px-10 lg:px-32 p-2 lg:p-10 mt-4">
          <div className="flex flex-col gap-y-[18px] text-center">
            <h1 className="text-4xl font-bold">
              Kuis Pertemuan {quizList?.detail?.session_no}
            </h1>
          </div>
          <div className="flex flex-col gap-y-8 my-12">
            {quizList?.quizzes?.map((quiz, index) => (
              <Link
                key={index}
                href={`${pathname}/${quiz?.id}`}
                className="relative flex auto p-4 m-2 lg:m-0 flex-col bg-white shadow-lg text-start rounded-lg"
              >
                <div className="flex flex-col p-4">
                  <div className="flex w-full justify-between gap-4">
                    <h1 className="font-bold text-xl">{quiz?.title}</h1>
                    {quiz?.progress.status === 'ONGOING' ? (
                      <div className="h-fit bg-blue-base px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <FaRegClock size={14} />
                        </span>
                        {quiz?.progress.status}
                      </div>
                    ) : quiz?.progress.status === 'FINISHED' ? (
                      <div className="h-fit bg-success-base px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <FaCheckCircle size={14} />
                        </span>
                        {quiz?.progress.status}
                      </div>
                    ) : quiz?.progress.status === 'FAILED' ? (
                      <div className="h-fit bg-error-base px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <IoCloseCircle size={14} />
                        </span>
                        {quiz?.progress.status}
                      </div>
                    ) : null}
                  </div>

                  <p className="text-md flex flex-col md:flex-row gap-2 text-gray-600 py-4">
                    Kuis {index + 1}
                    <span className="max-md:hidden block">|</span>
                    <span className="text-gray-400">
                      {quizList?.detail.subject_name}
                    </span>
                  </p>
                  <div className="flex gap-3">
                    <div className="flex gap-2 text-white px-4 py-2 my-[10px] text-[12px] rounded-full bg-blue-base items-center font-semibold">
                      <MdOutlineAccessTimeFilled size={16} />
                      <p>{quiz?.duration} Menit</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
