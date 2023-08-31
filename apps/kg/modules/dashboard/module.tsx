'use client';

import { FC, useEffect } from 'react';
import { SideBarSection } from './sidebar';
import { useDashboardData, useGetDashboard } from '../../hooks/dashboard/hook';
import { TDashboardItem } from '../../types/dashboard';

export const DashboardModule: FC = () => {
  const { data } = useGetDashboard();
  const { setDashboardData, getDashboardData } = useDashboardData();

  useEffect(() => {
    if (data) {
      setDashboardData(data?.data as TDashboardItem);
    }
  }, [data, setDashboardData]);

  return (
    <>
      <main className="py-2 bg-neutral-50 min-h-[220vh] w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-3 gap-x-10 px-6 md:px-8 lg:px-10">
            <SideBarSection />
          </div>
        </div>
      </main>
    </>
  );
};
