import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { FC, ReactElement, Suspense, useEffect, useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { useGetAssignment } from '../../../../hooks/assigment/hook';
import { TAssignmentUser } from '../../../../types/assigment';
import AssignedAssesment from '../../assets/assigned-assesment.svg';
import AssigmentAssigned from '../../assets/assigned-assigment.svg';
import AssigmentDone from '../../assets/assigned-done.svg';
import AssignedLate from '../../assets/assigned-late.svg';
import ImageNull from '../../assets/data-null.svg';
import { Assigment } from '../../component/assignment-card';
import { ErrorAssignment } from './error';

export const ContentSection: FC = (): ReactElement => {
  const { data } = useGetAssignment();
  const getAss = data?.data;
  const query = useSearchParams();
  const router = useRouter();
  const [active, setactive] = useState('semua-tugas');

  useEffect(() => {
    if (query.get('tab') === 'semua-tugas' || query.get('tab') === null) {
      setactive('semua-tugas');
    } else if (query.get('tab') === 'ditugaskan') {
      setactive('ONGOING');
    } else if (query.get('tab') === 'terlambat') {
      setactive('LATE');
    } else if (query.get('tab') === 'sedang-dinilai') {
      setactive('GRADING');
    } else if (query.get('tab') === 'selesai') {
      setactive('FINISHED');
    }
  }, [query, router, active]);

  return (
    <ErrorBoundary fallback={<ErrorAssignment />}>
      <Suspense fallback={<LoadingSpinner />}>
        <section className="lg:px-20 md:px-10 px-5 py-3 w-full mt-[36px] drop-shadow-md mb-3 min-h-screen max-w-[1440px] mx-auto">
          <div className="bg-white h-full rounded-[8px] dark:bg-gray-800 ">
            <div className="text-[20px] font-semibold text-center text-[#262626] border-b border-gray-200 hover:text-[#000] px-[50px] mb-10">
              <ul className="flex flex-wrap ">
                <li className="mr-2">
                  <button>
                    <a
                      className={`inline-block p-4 ${
                        query.get('tab') === 'semua-tugas' ||
                        query.get('tab') === null
                          ? 'text-[#0B568D] border-[#0B568D] dark:text-[#0B568D] dark:border-[#0B568D] border-b-2'
                          : ''
                      }     rounded-t-lg active hover:border-gray-300 dark:hover:text-gray-300 dark:text-[#0B568D]  `}
                      aria-current="page"
                      onClick={() => {
                        router.push('penugasan/?tab=semua-tugas');
                        setactive('semua-tugas');
                      }}
                    >
                      Semua Tugas
                    </a>
                  </button>
                </li>
                <li className="mr-2">
                  <button>
                    <a
                      className={`inline-block p-4 ${
                        query.get('tab') === 'ditugaskan'
                          ? 'text-[#0B568D] border-[#0B568D] dark:text-[#0B568D] dark:border-[#0B568D] border-b-2'
                          : ''
                      }     rounded-t-lg active hover:border-gray-300 dark:hover:text-gray-300  dark:text-[#0B568D] `}
                      aria-current="page"
                      onClick={() => {
                        router.push('penugasan/?tab=ditugaskan');
                        setactive('ONGOING');
                      }}
                    >
                      Ditugaskan
                    </a>
                  </button>
                </li>
                <li className="mr-2">
                  <button>
                    <a
                      className={`inline-block p-4 ${
                        query.get('tab') === 'terlambat'
                          ? 'text-[#0B568D] border-[#0B568D] dark:text-[#0B568D] dark:border-[#0B568D] border-b-2'
                          : ''
                      }     rounded-t-lg active hover:border-gray-300 dark:hover:text-gray-300 dark:text-[#0B568D]  `}
                      aria-current="page"
                      onClick={() => {
                        router.push('penugasan/?tab=terlambat');
                        setactive('LATE');
                      }}
                    >
                      Terlambat
                    </a>
                  </button>
                </li>
                <li className="mr-2">
                  <button>
                    <a
                      className={`inline-block p-4 ${
                        query.get('tab') === 'sedang-dinilai'
                          ? 'text-[#0B568D] border-[#0B568D] dark:text-[#0B568D] dark:border-[#0B568D] border-b-2'
                          : ''
                      }     rounded-t-lg active hover:border-gray-300 dark:hover:text-gray-300 dark:text-[#0B568D] `}
                      aria-current="page"
                      onClick={() => {
                        router.push('penugasan/?tab=sedang-dinilai');
                        setactive('GRADING');
                      }}
                    >
                      Sedang Dinilai
                    </a>
                  </button>
                </li>
                <li className="mr-2">
                  <button>
                    <a
                      className={`inline-block p-4 ${
                        query.get('tab') === 'selesai'
                          ? 'text-[#0B568D] border-[#0B568D] dark:text-[#0B568D] dark:border-[#0B568D] border-b-2'
                          : ''
                      }     rounded-t-lg active hover:border-gray-300 dark:hover:text-gray-300 dark:text-[#0B568D]`}
                      aria-current="page"
                      onClick={() => {
                        router.push('penugasan/?tab=selesai');
                        setactive('FINISHED');
                      }}
                    >
                      Selesai
                    </a>
                  </button>
                </li>
              </ul>
            </div>
            <div className=" pb-8 ">
              {active === 'semua-tugas' ? (
                getAss?.map((item: TAssignmentUser) => (
                  <Assigment
                    key={item.assignment_id}
                    titleAssigment={item.assignment_title}
                    category={
                      item.progress_status === 'ONGOING'
                        ? 'Ditugaskan'
                        : item.progress_status === 'LATE'
                        ? 'Terlambat'
                        : item.progress_status === 'FINISHED'
                        ? 'Selesai'
                        : item.progress_status === 'GRADING'
                        ? 'Sedang Dinilai'
                        : ''
                    }
                    titleCourse={item.assignment_desc}
                    date={item.progress_deadline}
                    time={item.progress_deadline}
                    bgLine={
                      item.progress_status === 'ONGOING'
                        ? 'bg-[#0B568D]'
                        : item.progress_status === 'LATE'
                        ? 'bg-[#D79210]'
                        : item.progress_status === 'FINISHED'
                        ? 'bg-[#2D9A41]'
                        : item.progress_status === 'GRADING'
                        ? 'bg-[#737373]'
                        : ''
                    }
                    classNameCategory={
                      item.progress_status === 'ONGOING'
                        ? 'text-[#0B568D]'
                        : item.progress_status === 'LATE'
                        ? 'text-[#D79210]'
                        : item.progress_status === 'FINISHED'
                        ? 'text-[#2D9A41]'
                        : item.progress_status === 'GRADING'
                        ? 'text-[#737373]'
                        : ''
                    }
                    imgAssigment={
                      item.progress_status === 'ONGOING'
                        ? AssigmentAssigned
                        : item.progress_status === 'LATE'
                        ? AssignedLate
                        : item.progress_status === 'FINISHED'
                        ? AssigmentDone
                        : item.progress_status === 'GRADING'
                        ? AssignedAssesment
                        : ''
                    }
                  />
                ))
              ) : getAss?.filter((item) =>
                  item.progress_status.includes(active)
                ).length == undefined ? (
                <div className="flex justify-center">
                  <Image src={ImageNull} alt={'empty'} />
                </div>
              ) : (
                getAss
                  ?.filter((item) => item.progress_status.includes(active))
                  .map((item) => (
                    <Assigment
                      key={item.assignment_id}
                      titleAssigment={item.assignment_title}
                      category={
                        item.progress_status === 'ONGOING'
                          ? 'Ditugaskan'
                          : item.progress_status === 'LATE'
                          ? 'Terlambat'
                          : item.progress_status === 'FINISHED'
                          ? 'Selesai'
                          : item.progress_status === 'GRADING'
                          ? 'Sedang Dinilai'
                          : ''
                      }
                      titleCourse={item.assignment_desc}
                      date={item.progress_deadline}
                      time={item.progress_deadline}
                      bgLine={
                        item.progress_status === 'ONGOING'
                          ? 'bg-[#0B568D]'
                          : item.progress_status === 'LATE'
                          ? 'bg-[#D79210]'
                          : item.progress_status === 'FINISHED'
                          ? 'bg-[#2D9A41]'
                          : item.progress_status === 'GRADING'
                          ? 'bg-[#737373]'
                          : ''
                      }
                      classNameCategory={
                        item.progress_status === 'ONGOING'
                          ? 'text-[#0B568D]'
                          : item.progress_status === 'LATE'
                          ? 'text-[#D79210]'
                          : item.progress_status === 'FINISHED'
                          ? 'text-[#2D9A41]'
                          : item.progress_status === 'GRADING'
                          ? 'text-[#737373]'
                          : ''
                      }
                      imgAssigment={
                        item.progress_status === 'ONGOING'
                          ? AssigmentAssigned
                          : item.progress_status === 'LATE'
                          ? AssignedLate
                          : item.progress_status === 'FINISHED'
                          ? AssigmentDone
                          : item.progress_status === 'GRADING'
                          ? AssignedAssesment
                          : ''
                      }
                    />
                  ))
              )}
            </div>
          </div>
        </section>
      </Suspense>
    </ErrorBoundary>
  );
};
