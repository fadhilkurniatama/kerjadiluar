'use client';
import { Tab } from '@headlessui/react';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { TMyStudyV2Item } from 'apps/kg/types/mystudy-module';
import { usePathname, useRouter } from 'next/navigation';
import { FC, ReactElement, Suspense, useState } from 'react';
import { useGetMyStudyv2 } from '../../../hooks/mystudy/mystudy-module/hook';
import FinishModule from './finish';
import OnProgressModule from './on-progress';

export const MyStudyModule: FC = (): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();

  const [active, setactive] = useState('on-progress');

  const { data: dataMyStudy, isLoading } = useGetMyStudyv2();

  const onProgressData = dataMyStudy?.data.filter(
    (item: TMyStudyV2Item) => item.progress_percentage !== 100
  );
  const isFinishedData = dataMyStudy?.data.filter(
    (item: TMyStudyV2Item) => item.progress_percentage === 100
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-(calc(100vh-192px)) rounded-lg shadow-sm bg-white px-6 pt-1">
      <div className=" max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4 mt-5">
          <Tab.Group>
            <Tab.List
              as={'div'}
              className="flex gap-6 text-lg font-medium border-b-2 text-neutral-400"
            >
              <Tab
                className={`${
                  active === 'on-progress'
                    ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                    : ''
                } py-2 px-4 cursor-pointer font-semibold`}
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
                } py-2 px-4 cursor-pointer font-semibold`}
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
              <Suspense fallback={<LoadingSpinner />}>
                {active === 'on-progress' && (
                  <OnProgressModule data={onProgressData} />
                )}
              </Suspense>
              <Suspense fallback={<LoadingSpinner />}>
                {active === 'finish' && <FinishModule data={isFinishedData} />}
              </Suspense>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>
    </div>
  );
};
