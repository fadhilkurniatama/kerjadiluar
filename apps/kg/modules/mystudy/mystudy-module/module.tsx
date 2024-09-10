'use client';

import React, { FC, ReactElement, useEffect, useMemo } from 'react';
import { Tab } from '@headlessui/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useGetMyStudyv2 } from '../../../hooks/mystudy/mystudy-module/hook';
import SkeletonLoader from './SkeletonLoader';
import { TabContentMyStudySection } from './tab-content/module';

const TabButton: FC<{
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
  isLast?: boolean;
}> = ({ isActive, onClick, children, isLast }) => (
  <Tab
    className={`${
      isActive ? 'bg-primary-500 text-white' : 'text-primary-500'
    } py-2 w-full cursor-pointer font-semibold outline-none ${
      isActive ? 'border-b-2 border-primary-500' : ''
    } ${!isLast ? 'border-r border-primary-500' : ''}`}
    onClick={onClick}
  >
    {children}
  </Tab>
);

export const MyStudyModule: FC = (): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'semua';

  const { data: dataMyStudy, isLoading } = useGetMyStudyv2();

  const { allSubjects, collegeSubjects, bootcampSubjects, completedSubjects } = useMemo(() => {
    if (!dataMyStudy?.data) return { allSubjects: [], collegeSubjects: [], bootcampSubjects: [], completedSubjects: [] };
    return {
      allSubjects: dataMyStudy.data.filter((item: any) => item.progress_percentage !== 100),
      collegeSubjects: dataMyStudy.data.filter((item: any) => item.progress_percentage !== 100 && item.type === 'INDIVIDUAL'),
      bootcampSubjects: dataMyStudy.data.filter((item: any) => item.progress_percentage !== 100 && item.type === 'GROUP'),
      completedSubjects: dataMyStudy.data.filter((item: any) => item.progress_percentage === 100),
    };
  }, [dataMyStudy]);

  useEffect(() => {
    if (!searchParams.get('tab')) {
      router.replace(`${pathname}?tab=semua`);
    }
  }, [pathname, router, searchParams]);

  const handleTabChange = (newTab: string) => {
    router.push(`${pathname}?tab=${newTab}`);
  };

  return (
    <div className="min-h-[calc(100vh-192px)] bg-white px-6 pt-2 md:px-14 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        <div className="mt-5">
          <h1 className="text-3xl font-bold text-primary-500">Studi Ku</h1>
          <p className="text-sm text-neutral-base">
            Lihat progress kuliah dan bootcamp kamu di sini
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-5">
          <Tab.Group as="div" className="w-full" defaultIndex={0}>
            <Tab.List className="flex text-sm sm:text-lg font-medium border border-primary-500 rounded-lg overflow-hidden">
              <TabButton
                isActive={tab === 'semua'}
                onClick={() => handleTabChange('semua')}
              >
                Semua Studi
              </TabButton>
              <TabButton
                isActive={tab === 'mata-kuliah'}
                onClick={() => handleTabChange('mata-kuliah')}
              >
                Mata Kuliah
              </TabButton>
              <TabButton
                isActive={tab === 'bootcamp'}
                onClick={() => handleTabChange('bootcamp')}
              >
                Bootcamp
              </TabButton>
              <TabButton
                isActive={tab === 'selesai'}
                onClick={() => handleTabChange('selesai')}
                isLast
              >
                Selesai
              </TabButton>
            </Tab.List>
            <Tab.Panels>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <TabContentMyStudySection data={allSubjects} />
                )}
              </Tab.Panel>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <TabContentMyStudySection data={collegeSubjects} />
                )}
              </Tab.Panel>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <TabContentMyStudySection data={bootcampSubjects} />
                )}
              </Tab.Panel>
              <Tab.Panel>
                {isLoading ? (
                  <SkeletonLoader />
                ) : (
                  <TabContentMyStudySection data={completedSubjects} />
                )}
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>
    </div>
  );
};

export default MyStudyModule;