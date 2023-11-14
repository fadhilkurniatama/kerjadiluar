'use client';
import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { useGetMyStudy } from '../../../hooks/mystudy/mystudy-module/hook';
import OrangBingungIcon from '../../../public/images/mystudy/mystudy-module/orang-bingung.svg';
import { TDataMajor, TDataSubject } from '../../../types/mystudy-module';
import { MajorSection } from './major/section';
import { SubjectSection } from './subject/section';

export const MyStudyModule: FC = (): ReactElement => {
  const { data } = useGetMyStudy();
  const dataMajorProps = data?.data?.dataMajor;
  const dataSubjectProps = data?.data?.dataSubjects;
  return (
    <div className="w-full max-w-[1440px] mx-auto min-h-(calc(100vh-192px))">
      <div className=" px-5 lg:px-16 ">
        {dataMajorProps ? (
          <div className="flex flex-col gap-7 mt-5">
            <MajorSection {...(dataMajorProps as TDataMajor)} />
            <SubjectSection
              dataSubjectProps={dataSubjectProps as Array<TDataSubject>}
            />
          </div>
        ) : (
          <div className="w-fit m-auto">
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
        )}
      </div>
    </div>
  );
};
