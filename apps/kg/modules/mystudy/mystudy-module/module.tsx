'use client';

import { Tab } from '@headlessui/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FC, ReactElement, useEffect, useMemo } from 'react';
import { useGetMyStudyv2 } from '../../../hooks/mystudy/mystudy-module/hook';
import FinishModule from './finish';
import OnProgressModule from './on-progress';
import SkeletonLoader from './SkeletonLoader';

const TabButton: FC<{ isActive: boolean; onClick: () => void; children: React.ReactNode }> = ({ isActive, onClick, children }) => (
  <Tab
    className={`${
      isActive ? 'border-b-2 border-primary-500 text-primary-500' : 'text-neutral-400'
    } py-2 px-4 cursor-pointer font-semibold outline-none`}
    onClick={onClick}
  >
    {children}
  </Tab>
);

export const MyStudyModule: FC = (): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'on-progress';

  const { data: dataMyStudy, isLoading } = useGetMyStudyv2();

  const { onProgressData, isFinishedData } = useMemo(() => {
    if (!dataMyStudy?.data) return { onProgressData: [], isFinishedData: [] };
    return {
      onProgressData: dataMyStudy.data.filter((item: any) => item.progress_percentage !== 100),
      isFinishedData: dataMyStudy.data.filter((item: any) => item.progress_percentage === 100)
    };
  }, [dataMyStudy]);

  useEffect(() => {
    router.replace(`${pathname}?tab=${tab}`);
  }, [tab, pathname, router]);

  const handleTabChange = (newTab: string) => {
    router.push(`${pathname}?tab=${newTab}`);
  };

  return (
    <div className="min-h-[calc(100vh-192px)] bg-white px-6 pt-2 md:px-14 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4 mt-5">
          <Tab.Group selectedIndex={tab === 'on-progress' ? 0 : 1} onChange={(index) => handleTabChange(index === 0 ? 'on-progress' : 'finish')}>
            <Tab.List className="flex gap-6 text-lg font-medium border-b-2">
              <TabButton isActive={tab === 'on-progress'} onClick={() => handleTabChange('on-progress')}>
                Sedang Berjalan
              </TabButton>
              <TabButton isActive={tab === 'finish'} onClick={() => handleTabChange('finish')}>
                Selesai
              </TabButton>
            </Tab.List>
            <Tab.Panels>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <OnProgressModule data={onProgressData} />
                )}
              </Tab.Panel>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <FinishModule data={isFinishedData} />
                )}
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>
    </div>
  );
};