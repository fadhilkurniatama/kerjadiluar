'use client';
import { FC, ReactElement } from 'react';
import { useGetMyStudy } from '../../../hooks/mystudy/mystudy-module/hook';
import { MajorSection } from './major/section';
import { TDataMajor, TDataSubject } from '../../../types/mystudy-module';
import { SubjectSection } from './subject/section';
import Image from 'next/image';
import OrangBingungIcon from '../../../public/images/mystudy/mystudy-module/orang-bingung.svg';

import { BaseLayout } from '../../../components/layouts/base/section';

export const MyStudyModule: FC = (): ReactElement => {
  const { data } = useGetMyStudy();
  const dataMajorProps = data?.data?.dataMajor;
  const dataSubjectProps = data?.data?.dataSubjects;
  return (
    <BaseLayout title="Studi-ku">
      <div className="mx-auto px-5 lg:px-16 w-full max-w-[1440px]">
        {dataMajorProps ? (
          <div className="flex flex-col gap-7 mt-5">
            <MajorSection {...(dataMajorProps as TDataMajor)} />
            <SubjectSection
              dataSubjectProps={dataSubjectProps as Array<TDataSubject>}
            />
          </div>
        ) : (
          <div className="w-fit m-auto">
            <Image src={OrangBingungIcon} alt="simulasi-null" />
            <h1 className="text-xl font-bold text-center">
              Tidak Ada Data Mata Kuliah
            </h1>
          </div>
        )}
      </div>
    </BaseLayout>
  );
};
