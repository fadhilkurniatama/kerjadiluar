'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { ReactElement } from 'react';
import { BsFillPlayCircleFill } from 'react-icons/bs';
import { IoIosCheckmarkCircle } from 'react-icons/io';
import { IoDocumentText } from 'react-icons/io5';
import { useGetModuleById } from '../../../hooks/mystudy/module/hook';
import DoneIcon from '../../../public/images/mystudy/module/done-icon.svg';
import { TModuleItem } from '../../../types/module-content';

export const ModuleMyStudyModule = ({
  dataParams,
}: {
  dataParams: { sessionId: string };
}): ReactElement => {
  const paramsSessionId = dataParams.sessionId;
  const params = useParams();
  const pathname = usePathname();
  const { subjectName } = params;
  const { data } = useGetModuleById(paramsSessionId);
  const splitedPath = pathname.split('/');
  const sessionIndex = splitedPath[splitedPath.length - 2].split('-')[1];

  const dataModules: Array<TModuleItem> = data?.data as Array<TModuleItem>;

  return (
    <div className="max-w-[1440px] mx-auto w-full min-h-(calc(100vh-257px))">
      <div className="w-full justify-start md:px-10 lg:px-32 p-2 lg:p-10 mt-4">
        <div className="w-full">
          <h3 className="text-center text-lg md:text-xl lg:text-[28px] font-extrabold text-neutral-900">
            {decodeURIComponent(subjectName as string)}
          </h3>
        </div>
        <div className="flex flex-col gap-y-8 my-12">
          {dataModules?.map((module, index) => (
            <Link
              key={index}
              href={`${pathname}/${module?.title}/${module?.id}`}
              className="relative flex auto p-4 m-2 lg:m-0 flex-col bg-white shadow-lg text-start rounded-lg"
            >
              {module?.is_all_video_seen && (
                <div className="absolute top-7 right-7 w-5 h-5">
                  <Image src={DoneIcon} alt="done-icon" className="w-full" />
                </div>
              )}
              <div className="flex flex-col p-4">
                <h1 className="font-bold text-xl">{module?.title}</h1>

                <p className="text-md flex flex-col md:flex-row gap-2 text-gray-600 py-4">
                  <span className="shrink-0">Pertemuan {sessionIndex}</span>
                  <span className="max-md:hidden block">|</span>
                  <span className="text-gray-400">{module?.description}</span>
                </p>
                <div className="flex gap-3">
                  <div className=" flex gap-2 text-white px-2 py-2 my-[10px] text-[12px] rounded-[5px] bg-blue-base items-center font-semibold">
                    <BsFillPlayCircleFill size={16} />
                    <p>{module?.total_videos} Video</p>
                  </div>
                  <div className="flex gap-2 text-white px-2 py-2 my-[10px] text-[12px] rounded-[5px] bg-orange-base items-center font-semibold">
                    <IoDocumentText size={16} />
                    <p>{module?.total_documents} Dokumen</p>
                  </div>
                  <div className="flex gap-2 text-white px-2 py-2 my-[10px] text-[12px] rounded-[5px] bg-green-base items-center font-semibold">
                    <IoIosCheckmarkCircle size={16} />
                    <p>Selesai</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
