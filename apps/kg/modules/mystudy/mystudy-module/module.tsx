'use client';
import Image from 'next/image';
import { FC, ReactElement, Suspense, useEffect, useState } from 'react';
import {
  useGetMyStudy,
  useGetMyStudyv2,
} from '../../../hooks/mystudy/mystudy-module/hook';
import OrangBingungIcon from '../../../public/images/mystudy/mystudy-module/orang-bingung.svg';
import { TDataMajor, TDataSubject } from '../../../types/mystudy-module';
import { MajorSection } from './major/section';
import { SubjectSection } from './subject/section';
import { Tab } from '@headlessui/react';
import { usePathname, useRouter } from 'next/navigation';
import OnProgressModule from './on-progress';
import FinishModule from './finish';

export const MyStudyModule: FC = (): ReactElement => {
  // const { data } = useGetMyStudy();
  // const dataMajorProps = data?.data?.dataMajor;
  // const dataSubjectProps = data?.data?.dataSubjects;

  const router = useRouter();
  const pathname = usePathname();

  const [active, setactive] = useState('on-progress');

  const { data: dataMyStudy } = useGetMyStudyv2();

  return (
    <div className="w-full max-w-[1440px] mx-auto min-h-(calc(100vh-192px))">
      <div className=" ">
        <div className="flex flex-col gap-7 mt-5">
          <Tab.Group>
            <Tab.List
              as={'div'}
              className="flex gap-6 mb-10 text-lg font-medium border-b-2 text-neutral-400"
            >
              <Tab
                className={`${
                  active === 'on-progress'
                    ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                    : ''
                } py-2 px-4 cursor-pointer`}
                as={'div'}
                onClick={() => {
                  setactive('on-progress');
                  router.replace(`${pathname}?tab=on-progress`);
                }}
              >
                Sedang Berjalan
              </Tab>
              <Tab
                className={`${
                  active === 'finish'
                    ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                    : ''
                } py-2 px-4 cursor-pointer`}
                as={'div'}
                onClick={() => {
                  setactive('finish');
                  router.push(`${pathname}?tab=finish`);
                }}
              >
                Selesai
              </Tab>
            </Tab.List>
            <Tab.Panels>
              <Suspense fallback={'Loading...'}>
                {active === 'on-progress' && (
                  <OnProgressModule data={dataMyStudy} />
                )}
              </Suspense>
              <Suspense fallback={'Loading...'}>
                {active === 'finish' && <FinishModule />}
              </Suspense>
            </Tab.Panels>
          </Tab.Group>
        </div>

        {/* <div className="w-fit m-auto">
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
          </div> */}
      </div>
    </div>
  );
};
