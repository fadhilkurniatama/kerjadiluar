'use client';
import { FC, ReactElement } from 'react';
import { BaseLayout } from '../../../components/layouts/base/section';
import { useGetSubjectDetailsById } from '../../../hooks/mystudy/subject-detail/hook';
import Image from 'next/image';
import { SessionSection } from './session';
import { TDataSession } from '../../../types/subjectDetails';
import OrangBingungIcon from '../../../public/images/mystudy/mystudy-module/orang-bingung.svg';

export const SubjectDetailsModule: FC<any> = ({ dataParams }): ReactElement => {
  const paramsId = dataParams.subjectId;
  const { data } = useGetSubjectDetailsById(paramsId);

  const dataSubjectDetails = data?.data.dataSubject;
  const dataSessions = data?.data.dataSessions;

  const thumbnailImg = dataSubjectDetails?.thumbnail.includes('.')
    ? dataSubjectDetails.thumbnail
    : '';

  return (
    <BaseLayout title="Studi-ku">
      <div className="mx-auto px-[7%] my-8 flex flex-col gap-y-10 max-w-[1440px] w-full">
        <div className="flex flex-col gap-y-[30px] items-center">
          <h3 className="text-black text-[28px] text-center font-bold">
            {dataSubjectDetails?.name}
          </h3>
          <div className="w-full h-[253px]">
            <Image
              src={thumbnailImg || OrangBingungIcon}
              alt={`${dataSubjectDetails?.name}-image`}
              width={1170}
              height={250}
              className="h-full object-cover rounded-lg mx-auto"
            />
          </div>
          <p className="text-lg font-normal text-neutral-800 text-justify">
            {dataSubjectDetails?.description
              ? dataSubjectDetails?.description
              : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus veritatis ducimus enim inventore odio sunt sequi obcaecati cumque qui rem quod animi, ab distinctio nemo nam, accusantium quam, repellendus odit!'}
          </p>
        </div>

        <div className="flex flex-col gap-[25px] select-none">
          {dataSessions?.map((session: TDataSession, index: number) => (
            <SessionSection key={index} index={index} session={session} />
          ))}
        </div>
      </div>
    </BaseLayout>
  );
};
