'use client';

import { Card } from '@kampus-gratis/components/molecules';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import Search from '../../../../assets/drill-simulasi/search.svg';
import OrangBingungIcon from '../../../../public/images/mystudy/mystudy-module/orang-bingung.svg';
import {
  TMyStudyV2Item,
  TMyStudyv2Response,
} from '../../../../types/mystudy-module';

type Props = {
  data: TMyStudyv2Response;
};

const OnProgressModule = ({ data }: Props) => {
  const [filteredData, setFilteredData] = useState(data);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const name = event.target.value.toLowerCase();
    const filtered = name
      ? data.data.filter((item: TMyStudyV2Item) =>
          item.name.toLowerCase().includes(name)
        )
      : data.data;
    setFilteredData(filtered);
  };

  useEffect(() => {
    if (data) {
      setFilteredData(data.data);
    }
  }, [data]);

  return (
    <div className="w-full mx-auto">
      <div className="">
        <div className="bg-[#F5F5F5] dark:bg-[#222529] h-[56px] mt-10 mb-10 rounded-[8px] text-black">
          <div className="flex gap-3 py-4 ">
            <Image
              src={Search}
              alt={'search'}
              width={28}
              className="ml-3"
              style={{
                width: 'auto',
                height: 'auto',
              }}
            />
            <input
              type={'text'}
              className="bg-transparent w-full focus:outline-none bg-[#F5F5F5]"
              placeholder="Cari Bootcamp atau Mata Kuliah"
              onChange={(e) => handleInputChange(e)}
            />
          </div>
        </div>
      </div>
      {filteredData?.length === 0 && (
        <div className="w-full flex justify-center">
          <div className="w-fit p-1 lg:p-4 bg-white dark:bg-gray-600 mb-10">
            <Image
              src={OrangBingungIcon}
              alt="simulasi-null"
              style={{
                width: 'auto',
                height: 'auto',
              }}
            />
            <h1 className="text-xl font-bold text-center">
              Tidak Ada Data Mata Kuliah
            </h1>
          </div>
        </div>
      )}
      <div
        className={
          'relative grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-y-7 gap-x-9 mt-[30px] pb-40 '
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
                  <Card
                    href={`/studi-ku/${subject.name}/${subject.id}`}
                    key={subject.id}
                    className="rounded-lg px-6 lg:px-4 shadow-xl h-[470px] relative"
                    hasImage={true}
                    imgwidth={500}
                    imgheight={500}
                    imgStyle="rounded-lg md:h-[240px] md:w-full object-cover mx-auto md:mx-0"
                    src={thumbnailImg || OrangBingungIcon}
                    titleStyle={'text-xl font-bold mt-0 text-primary-500'}
                    icon={
                      <div className="flex flex-wrap justify-between ">
                        <div>
                          <div className="text-green-500 py-1 px-2 my-3 text-[12px] font-semibold rounded-lg bg-green-100">
                            Semester {subject.subject_semester}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="text-yellow-500 py-1 px-2 my-3 text-[12px] font-semibold rounded-lg bg-yellow-100">
                            {subject.credit} SKS
                          </div>
                          <div className="text-primary-500 py-1 px-2 my-3 text-[12px] font-semibold rounded-lg bg-primary-100">
                            {subject.session_count} Pertemuan
                          </div>
                          <div className="text-red-base py-1 px-2 my-3 text-[12px] font-semibold rounded-lg bg-red-100">
                            {subject.student_count} Peserta
                          </div>
                        </div>
                      </div>
                    }
                  >
                    <div className="flex flex-col w-full">
                      <p className="text-sm text-neutral-base">
                        {subject.subject_code
                          ? subject.subject_code
                          : '#NoSubject'}
                      </p>
                      <h1 className="text-base font-bold mt-0 text-primary-500 w-full">
                        {subject.name}
                      </h1>
                      <p className="text-sm text-neutral-base pb-5">
                        {subject.teacher_name}
                      </p>
                      <div className="flex items-center w-full absolute bottom-4">
                        <div className="w-[65%] lg:w-[80%]">
                          <div className="flex w-full bg-neutral-350 rounded-full h-2.5">
                            <div
                              className="bg-success-500 h-2.5 rounded-full"
                              style={{
                                width: `${subject.progress_percentage}%`,
                              }}
                            />
                          </div>
                        </div>
                        <p className="text-neutral-base text-center w-[35%] lg:w-[20%] pr-8 lg:pr-5 pb-2">
                          {subject.progress_percentage}%
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
          </>
        )}
      </div>
    </div>
  );
};

export default OnProgressModule;
