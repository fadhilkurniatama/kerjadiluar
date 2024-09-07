import EmptyState from '@kampus-gratis/apps/kg/components/empty-state';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Avatar from 'react-avatar';
import { BsFillPeopleFill } from 'react-icons/bs';
import { FaArrowRight, FaFlag } from 'react-icons/fa';
import { FaFolderOpen, FaInbox } from 'react-icons/fa6';
import {
  TMyStudyV2Item,
  TMyStudyv2Response,
} from '../../../../types/mystudy-module';
import { SearchInput } from './search-input';

export const TabContentMyStudySection = (data: TMyStudyv2Response) => {
  const [filteredData, setFilteredData] = useState(data);
  const router = useRouter();

  return (
    <div className="w-full mx-auto">
      <SearchInput data={data.data} setFilteredData={setFilteredData} />
      {filteredData?.length === 0 && (
        <EmptyState text="Bootcamp atau mata kuliah tidak ditemukan" />
      )}
      <div
        className={
          'relative grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 mt-[30px] pb-40'
        }
      >
        {filteredData?.length === 0 ? (
          ''
        ) : (
          <>
            {filteredData?.length > 0 &&
              filteredData?.map((subject: TMyStudyV2Item) => {
                const thumbnailImg = subject.thumbnail.includes('.')
                  ? subject.thumbnail
                  : '';

                return (
                  <div
                    key={subject.id}
                    className="flex flex-col w-full gap-2 justify-between h-full rounded-lg p-4 shadow-xl relative border"
                  >
                    <div className="">
                      <Image
                        src={thumbnailImg}
                        alt={subject.name}
                        width={300}
                        height={200}
                        className="rounded-lg w-full h-32 object-cover"
                      />

                      <h1 className="text-lg mt-3 font-bold w-full">
                        {subject.name}
                      </h1>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="w-full text-sm font-semibold font-sans rounded-md flex items-center gap-2">
                          <div className="bg-yellow-100 text-yellow-600 rounded-2xl p-3">
                            <FaInbox className="" />
                          </div>
                          {subject.credit} SKS
                        </div>
                        <div className="w-full text-sm font-semibold font-sans rounded-md flex items-center gap-2">
                          <div className="bg-primary-100 text-primary-500 rounded-2xl p-3">
                            <FaFolderOpen />
                          </div>
                          {subject.session_count} Pertemuan
                        </div>
                        <div className="w-full text-sm font-semibold font-sans rounded-md flex items-center gap-2">
                          <div className="bg-red-100 text-red-500 rounded-2xl p-3">
                            <BsFillPeopleFill />
                          </div>
                          {subject.student_count} Peserta
                        </div>
                        <div className="w-full text-sm font-semibold font-sans rounded-md flex items-center gap-2">
                          <div className="bg-green-100 text-green-500 rounded-2xl p-3">
                            <FaFlag />
                          </div>
                          {subject.subject_code}
                        </div>
                      </div>
                    </div>
                    <div className="w-full space-y-2">
                      <div className="flex justify-end font-sans">
                        <p className="font-semibold">
                          {subject.progress_percentage || 0}%
                        </p>
                      </div>
                      <div className="w-full">
                        <div className="relative w-full bg-neutral-350 rounded-full h-2.5">
                          <div
                            className="absolute bg-green-500 h-full rounded-full transition-all duration-300 ease-in-out"
                            style={{
                              width: `${subject.progress_percentage}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex justify-between gap-2">
                        <div className="mt-2 flex items-center gap-2">
                          <Avatar
                            name={subject.teacher_name}
                            size="40"
                            round={true}
                            color="#000"
                          />
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold">
                              {subject.teacher_name}
                            </span>
                            <span className="text-xs text-neutral-500">
                              Pengajar
                            </span>
                          </div>
                        </div>
                        <button
                          className="text-white bg-primary-500 text-sm font-semibold flex items-center gap-1 px-4 py-2 rounded-lg mt-2"
                          onClick={() => router.push(`/studi-ku/${subject.id}`)}
                        >
                          Lanjut Belajar
                          <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </>
        )}
      </div>
    </div>
  );
};
