'use client';

import { FC, useEffect } from 'react';
import { SideBarSection } from './sidebar';
import { useDashboardData, useGetDashboard } from '../../hooks/dashboard/hook';
import { TDashboardItem } from '../../types/dashboard';
import { ContentSection } from './content';

export const DashboardModule: FC = () => {
  const { data } = useGetDashboard();
  const { setDashboardData } = useDashboardData();

  useEffect(() => {
    if (data) {
      setDashboardData(data?.data as TDashboardItem);
    }
  }, [data, setDashboardData]);

  return (
    <>
      <main className="py-2 px-6 md:px-14 lg:px-16 bg-neutral-50 min-h-[220vh] w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-3 gap-x-10 ">
            <SideBarSection />
            <ContentSection />
          </div>
        </div>
      </main>
    </>
  );
};
