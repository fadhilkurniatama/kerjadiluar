'use client';

import { Tab } from '@headlessui/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FC, ReactElement, useEffect, useMemo } from 'react';
import { useGetMyStudyv2 } from '../../../hooks/mystudy/mystudy-module/hook';
import FinishModule from './finish';
import OnProgressModule from './on-progress';
import SkeletonLoader from './SkeletonLoader';
import { TabContentMyStudySection } from './tab-content/module';

const TabButton: FC<{
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
  isCenter?: boolean;
}> = ({ isActive, onClick, children, isCenter }) => (
  <Tab
    className={`${
      isActive ? 'bg-primary-500 text-white' : 'text-primary-500'
    } py-2 w-full cursor-pointer font-semibold outline-none ${
      isActive ? 'border-b-2 border-primary-500' : ''
    } ${isCenter ? 'border-x border-primary-500' : ''}`}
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

  const { collegeSubject, bootcampSubject, isFinishedData } = useMemo(() => {
    if (!dataMyStudy?.data)
      return { collegeSubject: [], bootcampSubject: [], isFinishedData: [] };
    return {
      collegeSubject: dataMyStudy.data.filter(
        (item: any) =>
          item.progress_percentage !== 100 && item.type === 'INDIVIDUAL'
      ),
      bootcampSubject: dataMyStudy.data.filter(
        (item: any) => item.progress_percentage !== 100 && item.type === 'GROUP'
      ),
      isFinishedData: dataMyStudy.data.filter(
        (item: any) => item.progress_percentage === 100
      ),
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
        <div className="mt-5">
          <h1 className="text-3xl font-bold text-primary-500">Studi Ku</h1>
          <p className="text-sm text-neutral-base">
            Lihat progress kuliah atau bootcamp kamu disini
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-5">
          <Tab.Group as="div" className="w-full" defaultIndex={0}>
            <Tab.List className="flex text-sm sm:text-lg font-medium border border-primary-500 rounded-lg overflow-hidden">
              <TabButton
                isActive={tab === 'on-progress'}
                onClick={() => handleTabChange('on-progress')}
              >
                Kuliah
              </TabButton>
              <TabButton
                isActive={tab === 'bootcamp'}
                onClick={() => handleTabChange('bootcamp')}
                isCenter={true}
              >
                Bootcamp
              </TabButton>
              <TabButton
                isActive={tab === 'finish'}
                onClick={() => handleTabChange('finish')}
              >
                Selesai
              </TabButton>
            </Tab.List>
            <Tab.Panels>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <TabContentMyStudySection data={collegeSubject} />
                )}
              </Tab.Panel>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <TabContentMyStudySection data={bootcampSubject} />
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
