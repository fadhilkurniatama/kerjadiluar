'use client';

import { useGetAllAdministration } from 'apps/kg/hooks/administration/hook';
import { useRouter } from 'next/navigation';
import { FC, useEffect } from 'react';
import { useDashboardData, useGetDashboard } from '../../hooks/dashboard/hook';
import { TDashboardItem } from '../../types/dashboard';
import { ContentSection } from './content';
import { SideBarSection } from './sidebar';

export const DashboardModule: FC = () => {
  const router = useRouter();
  const { data } = useGetDashboard();
  const { data: getAdministration } = useGetAllAdministration();

  const biodata = getAdministration?.data?.status;

  const { setDashboardData } = useDashboardData();

  useEffect(() => {
    if (biodata === 'NOT_SUBMITTED') {
      router.push('/administrasi');
    }
    if (data) {
      setDashboardData(data?.data as TDashboardItem);
    }
  }, [data, setDashboardData, biodata]);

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
