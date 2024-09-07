import { useState } from 'react';
import {
  TMyStudyV2Item,
  TMyStudyv2Response,
} from '../../../../types/mystudy-module';
import { SearchInput } from './search-input';
import EmptyState from '@kampus-gratis/apps/kg/components/empty-state';
import Image from 'next/image';
import {
  FaFolderOpen,
  FaHashtag,
  FaInbox,
  FaSquareCaretRight,
} from 'react-icons/fa6';
import { BsFillPeopleFill } from 'react-icons/bs';
import { FaArrowRight, FaFlag } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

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

                      <h1 className="text-lg mt-3 leading-6 font-bold text-primary-500 w-full">
                        {subject.name}
                      </h1>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="text-yellow-500 py-2 justify-center w-full text-sm font-semibold rounded-md flex items-center gap-2 bg-yellow-100">
                          <FaInbox />
                          {subject.credit} SKS
                        </div>
                        <div className="text-primary-500 py-2 justify-center w-full text-sm font-semibold rounded-md flex items-center gap-2 bg-primary-100">
                          <FaFolderOpen />
                          {subject.session_count} Pertemuan
                        </div>
                        <div className="text-red-base py-2 justify-center w-full text-sm font-semibold rounded-md flex items-center gap-2 bg-red-100">
                          <BsFillPeopleFill />
                          {subject.student_count} Peserta
                        </div>
                        <div className="text-green-500 py-2 justify-center w-full text-sm font-semibold rounded-md flex items-center gap-2 bg-green-100">
                          <FaFlag />
                          {subject.teacher_name}
                        </div>
                      </div>
                    </div>
                    <div className="w-full space-y-2">
                      <div className=" flex justify-between">
                        <p className="">Progres</p>
                        <p className="font-semibold">
                          {subject.progress_percentage || 0}%
                        </p>
                      </div>
                      <div className="w-full">
                        <div className="flex w-full bg-neutral-350 rounded-full h-2.5">
                          <div
                            className="bg-green-500 h-2.5 rounded-full"
                            style={{
                              width: `${subject.progress_percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <div className="mt-2 text-primary-500 text-sm font-mono rounded-lg flex items-center gap-1">
                          <FaHashtag className="text-primary-500" />
                          {subject.subject_code
                            ? subject.subject_code
                            : '#NoSubject'}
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
