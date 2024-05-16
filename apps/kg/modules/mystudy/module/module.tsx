'use client';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import EmptyState from 'apps/kg/components/empty-state';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { ReactElement } from 'react';
import { BsFillPlayCircleFill } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';
import { IoDocumentText } from 'react-icons/io5';
import { useGetModuleById } from '../../../hooks/mystudy/module/hook';
import {
  TModuleContentDetail,
  TModuleItem,
} from '../../../types/module-content';

export const ModuleMyStudyModule = (): ReactElement => {
  const pathname = usePathname();
  const { subjectId, sessionId } = useParams();
  const { data, isLoading } = useGetModuleById(
    subjectId as string,
    sessionId as string
  );
  const dataModules: TModuleItem[] = data?.data.modules as TModuleItem[];
  const dataDetail: TModuleContentDetail = data?.data
    .detail as TModuleContentDetail;

  const myStudyModuleBreadcrumb = [
    ...StudiKuBreadCumbs,
    {
      name: dataDetail?.subject_name,
      link: `/studi-ku/${subjectId}`,
    },
    {
      name: `Pertemuan ${dataDetail?.session_no}`,
      link: `/studi-ku/${subjectId}/${sessionId}`,
    },
  ];

  if (!data) {
    return <EmptyState text="Oops! Halaman ini tidak tersedia." />;
  }

  if (isLoading) return <LoadingSpinner />;

  if (dataModules?.length === 0)
    return <EmptyState text="Oops! Modul ini belum tersedia." />;

  return (
    <>
      <BreadCrumb
        className="px-5"
        items={myStudyModuleBreadcrumb}
        bgColor="bg-white"
      />
      <div className="max-w-[1440px] mx-auto w-full">
        <div className="w-full justify-start md:px-10 lg:px-32 p-2 lg:p-10 mt-4">
          <div className="w-full">
            <h3 className="text-center text-lg md:text-xl lg:text-[28px] font-extrabold text-neutral-900">
              {''}
            </h3>
          </div>
          <div className="flex flex-col gap-y-8 my-12">
            {dataModules?.map((module, index) => (
              <Link
                key={index}
                href={`${pathname}/${module?.id}`}
                className={`flex auto p-4 m-2 lg:m-0 flex-col shadow-lg text-start rounded-lg 
              `}
              >
                <div className="flex flex-col p-4">
                  <div className="flex w-full justify-between gap-4">
                    <h1 className="font-bold text-xl">{module?.title}</h1>
                    {module?.submitted && (
                      <div className="h-fit bg-green-500 px-4 py-2 rounded-full uppercase text-xs text-white font-bold select-none flex items-center gap-1.5">
                        <span>
                          <FaCheckCircle size={14} />
                        </span>
                        FINISHED
                      </div>
                    )}
                  </div>

                  <p className="text-md flex flex-col md:flex-row gap-2 text-gray-600 py-4">
                    <span className="shrink-0">
                      Pertemuan {dataDetail?.session_no}
                    </span>
                    <span className="max-md:hidden block">|</span>
                    <span className="text-gray-400">{module?.description}</span>
                  </p>
                  <div className="flex gap-3">
                    <div className=" flex gap-2 text-white px-4 py-2 my-[10px] text-[12px] rounded-full bg-blue-base items-center font-semibold">
                      <BsFillPlayCircleFill size={16} />
                      <p>{module?.total_videos} Video</p>
                    </div>
                    <div className="flex gap-2 text-white px-4 py-2 my-[10px] text-[12px] rounded-full bg-orange-base items-center font-semibold">
                      <IoDocumentText size={16} />
                      <p>{module?.total_documents} Dokumen</p>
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
