'use client';

import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useGetMyStudyListAssignment } from 'apps/kg/hooks/mystudy/assignment/hook';
import { TListAssignment } from 'apps/kg/types/mystudy-assignment';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { ReactElement } from 'react';
import { FaCheckCircle, FaRegClock } from 'react-icons/fa';
import { GiSandsOfTime } from 'react-icons/gi';
import OrangBingungIcon from '../../../public/images/mystudy/mystudy-module/orang-bingung.svg';
import EmptyState from 'apps/kg/components/empty-state';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';
import { IoCloseCircle } from 'react-icons/io5';

export const StudyPlanAssigmentModule = (): ReactElement => {
  const pathname = usePathname();
  const { subjectId, sessionId } = useParams();
  const { data, isLoading } = useGetMyStudyListAssignment(
    subjectId as string,
    sessionId as string
  );

  const getDaysLeft = (deadline: Date | string): string => {
    const deadlineDate = new Date(deadline);
    const currentDate = new Date();
    const diffTime = deadlineDate.getTime() - currentDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) {
      return 'Hari ini';
    } else if (diffDays < 0) {
      return 'Melewati deadline';
    } else {
      return `${diffDays} hari lagi`;
    }
  };

  const dataAssignment: TListAssignment[] = data?.data?.assignments;

  console.log(dataAssignment);

  const studyAssigmentBreadcrumb = [
    ...StudiKuBreadCumbs,
    {
      name: data?.data?.detail?.subject_name,
      link: `/studi-ku/${subjectId}`,
    },
    {
      name: 'Pertemuan ' + data?.data?.detail?.session_no,
      link: `/studi-ku/${subjectId}/penugasan`,
    },
  ];

  if (isLoading) return <LoadingSpinner />;

  if (dataAssignment?.length === 0) {
    return <EmptyState text="Oops! Penugasan ini belum tersedia." />;
  }

  return (
    <>
      <BreadCrumb items={studyAssigmentBreadcrumb} bgColor="bg-neutral-50" />
      <div className="max-w-[1440px] mx-auto w-full min-h-(calc(100vh-257px))">
        <div className="w-full justify-start md:px-10 lg:px-32 p-2 lg:p-10 mt-4">
          <div className="w-full">
            <h3 className="text-center text-lg md:text-xl lg:text-[28px] font-extrabold text-neutral-900">
              {data?.data?.detail?.subject_name}
            </h3>
          </div>
          <div className="flex flex-col gap-y-8 my-12">
            {dataAssignment?.map((assignment, index) => (
              <Link
                key={index}
                href={`${pathname}/${assignment?.id}`}
                className={`flex auto p-4 m-2 flex-col shadow-lg text-start rounded-lg w-[80%] mx-auto
              `}
              >
                <div className="flex flex-col p-4">
                  <div className="flex w-full justify-between gap-4">
                    <h1 className="font-bold text-xl">{assignment?.title}</h1>
                    {assignment?.progress.status === 'ONGOING' ? (
                      <div className="h-fit bg-blue-base px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <FaRegClock size={14} />
                        </span>
                        {assignment?.progress.status}
                      </div>
                    ) : assignment?.progress.status === 'FINISHED' ? (
                      <div className="h-fit bg-success-base px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <FaCheckCircle size={14} />
                        </span>
                        {assignment?.progress.status}
                      </div>
                    ) : assignment?.progress.status === 'FAILED' ? (
                      <div className="h-fit bg-error-base px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <IoCloseCircle size={14} />
                        </span>
                        {assignment?.progress.status}
                      </div>
                    ) : null}
                  </div>

                  <p className="text-md flex flex-col md:flex-row gap-2 text-gray-600 py-4">
                    <span className="shrink-0">Pertemuan {index + 1}</span>
                    <span className="max-md:hidden block">|</span>
                    <span className="text-gray-400">{assignment?.desc}</span>
                  </p>
                  {!assignment?.progress.status && (
                    <div className="flex gap-3">
                      <div className="flex gap-2 text-white px-4 py-2 my-[10px] text-[12px] rounded-full bg-red-base items-center font-semibold">
                        <GiSandsOfTime size={16} />
                        <p>{getDaysLeft(assignment?.progress.deadline)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default StudyPlanAssigmentModule;
