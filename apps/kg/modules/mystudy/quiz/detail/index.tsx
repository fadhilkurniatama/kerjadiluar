'use client';

import EmptyState from '@kampus-gratis/apps/kg/components/empty-state';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { FaArrowLeft } from 'react-icons/fa6';
import { useGetQuizDescById } from '../../../../hooks/mystudy/quiz/hook';
import { TQuizDescItem } from '../../../../types/quiz';
import { useEffect } from 'react';

export const QuizDetailModule = () => {
  const { subjectId, sessionId, quizId } = useParams();
  const { data, isLoading } = useGetQuizDescById(
    subjectId as string,
    sessionId as string,
    quizId as string
  );
  const pathname = usePathname();
  const quizDesc: TQuizDescItem = data?.data?.quiz;

  const detailQuizBreadcrumbs = [
    ...StudiKuBreadCumbs,
    {
      name: data?.data.subject.name,
      link: `/studi-ku/${subjectId}`,
    },
    {
      name: quizDesc?.title,
      link: `/studi-ku/${subjectId}/session/${sessionId}/kuis/${quizId}`,
    },
  ];

  const dataSubjectDetails = data?.data?.subject;

  useEffect(() => {
    if (dataSubjectDetails?.name != undefined)
      document.title = `Kuis ${quizDesc.title} Pertemuan ${data?.data?.session.session_no} - ${dataSubjectDetails?.name} | Kampus Gratis`;

    if (
      typeof window !== 'undefined' &&
      dataSubjectDetails?.name != undefined
    ) {
      window.gtag('config', 'G-YWYY60L1FX', {
        page_title: `Kuis ${quizDesc.title} Pertemuan ${data?.data?.session.session_no} - ${dataSubjectDetails?.name} | Kampus Gratis`,
        page_location: window.location.href,
        page_path: window.location.pathname,
      });
    }

    console.log('dataSubjectDetails', dataSubjectDetails);
  }, [dataSubjectDetails, quizDesc]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!data) {
    return <EmptyState text="Oops! Kuis tidak ditemukan" />;
  }

  return (
    <>
      {' '}
      <BreadCrumb
        bgColor="bg-white"
        className="px-5 mt-10 sm:mt-0"
        items={detailQuizBreadcrumbs}
      />
      <div className="flex flex-col items-center gap-y-4 h-full mt-8">
        <div className="flex flex-col items-center gap-y-2">
          <h1 className="text-4xl font-semibold text-neutral-900">
            Kuis {quizDesc?.title}
          </h1>
          <p className="text-2xl font-normal text-neutral-500">
            Pertemuan {data?.data?.session?.session_no}
          </p>
        </div>
        <div className="flex flex-col md:flex-row min-h-[550px] items-center gap-11 text-neutral-900 px-8">
          <div className="h-[220px] md:h-[550px] w-[220px] md:w-[550px] relative overflow-hidden">
            <Image
              src={'/images/mystudy/quiz-home-person.svg'}
              width={0}
              height={0}
              priority
              alt=""
              style={{ width: '550px', height: 'auto' }}
              className="m-auto h-full w-full scale-125 left-0 absolute top-0"
            />
          </div>
          <div className="flex flex-col gap-y-[39px] h-[475px]">
            <div className="flex flex-col justify-between text-sm h-[380px] gap-2">
              <p>
                Kuis ini bertujuan untuk menguji pengetahuan Anda tentang materi
                yang telah dipelajari di pertemuan ini.
              </p>
              <p>Beberapa ketentuannya sebagai berikut:</p>
              <p>
                Terdapat{' '}
                <span className="font-bold">
                  {quizDesc?.total_questions} pertanyaan
                </span>{' '}
                yang harus dikerjakan dalam Kuis ini dan Setiap pertanyaan
                mempunyai bobot Nilai{' '}
                <span className="font-bold">
                  {quizDesc?.question_point} Poin
                </span>
              </p>
              {/* <p className="font-bold">
              Syarat Nilai Kelulusan : {quizDesc?.last_score} Poin
            </p> */}
              <p className="font-bold">
                Durasi Ujian : {quizDesc?.duration / 60} menit
              </p>
              <p>
                Setelah dimulai, kuis tidak dapat dihentikan, anda harus
                menyelesaikan kuis hingga selesai
              </p>
              <p>
                Anda mempunyai{' '}
                <span className="font-bold">
                  {quizDesc?.remaining_attempts} kali kesempatan
                </span>{' '}
                mengulang kuis
              </p>
              <p>
                Apabila tidak memenuhi syarat kelulusan, maka Anda harus
                menunggu selama 1 menit untuk mengulang pengerjaan Quiz kembali.
              </p>
              <p>Selamat Mengerjakan!</p>
            </div>

            <div className="w-full flex flex-col gap-y-2">
              {quizDesc?.remaining_attempts > 0 &&
                !localStorage.getItem(`selectedAnswers-${quizId}`) && (
                  <Link
                    href={`${pathname}/mulai?total_question=${quizDesc?.total_questions}`}
                  >
                    <button className="w-full h-[42px] lg:w-[328px] lg:h-[48px] text-[16px] font-medium bg-[#106FA4] text-white  flex gap-x-2 rounded justify-center items-center hover:opacity-75 duration-200">
                      Mulai Kuis (Sisa {quizDesc?.remaining_attempts})
                    </button>
                  </Link>
                )}

              {quizDesc?.remaining_attempts > 0 &&
                localStorage.getItem(`selectedAnswers-${quizId}`) && (
                  <Link
                    href={`${pathname}/mulai?total_question=${quizDesc?.total_questions}`}
                  >
                    <button className="w-full h-[42px] lg:w-[328px] lg:h-[48px] text-[16px] font-medium bg-yellow-500 text-white  flex gap-x-2 rounded justify-center items-center hover:opacity-75 duration-200">
                      Quiz Sedang Berlangsung ...
                    </button>
                  </Link>
                )}

              {quizDesc?.remaining_attempts === 0 && (
                <button
                  disabled={
                    quizDesc?.remaining_attempts === 0 ||
                    quizDesc?.total_questions === 0
                  }
                  className="w-full h-[42px] lg:w-[328px] lg:h-[48px] text-[16px] font-medium bg-neutral-400 text-white  flex gap-x-2 rounded justify-center items-center hover:opacity-75 duration-200 cursor-not-allowed"
                >
                  Kesempatan Habis!
                </button>
              )}

              {quizDesc?.remaining_attempts < 20 && (
                <Link
                  href={`${pathname}/riwayat-quiz?total_question=${quizDesc?.total_questions}`}
                >
                  <button className="w-full h-[42px] lg:w-[328px] lg:h-[48px] text-[16px] font-medium border-2 border-[#106FA4] text-[#106FA4] flex gap-x-2 rounded justify-center items-center hover:opacity-75 duration-200">
                    Lihat Riwayat
                  </button>
                </Link>
              )}
              <div className="mt-4">
                <Link
                  href={`/studi-ku/${subjectId}`}
                  className="text-blue-500 hover:text-blue-500/80 cursor-pointer flex items-center gap-x-2 underline"
                >
                  <FaArrowLeft />
                  Kembali
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
