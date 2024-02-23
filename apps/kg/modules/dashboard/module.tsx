'use client';

import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useProfile } from 'apps/kg/hooks/profile/hook';
import { redirect } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import { useDashboardData, useGetDashboard } from '../../hooks/dashboard/hook';
import { TDashboardItem } from '../../types/dashboard';
import PopupAdministration from './administration-popup';
import { ContentSection } from './content';
import { SideBarSection } from './sidebar';

export const DashboardModule: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { data: getDashboard, isLoading: isLoadingDashboard } =
    useGetDashboard();
  const { data: getProfile, isLoading: isLoadingProfile } = useProfile();

  const userRole = getProfile?.data?.user?.role;

  const { setDashboardData } = useDashboardData();

  useEffect(() => {
    if (getDashboard) {
      setDashboardData(getDashboard?.data as TDashboardItem);
    }
  }, [getDashboard, setDashboardData]);

  useEffect(() => {
    if (userRole === 'GUEST') {
      redirect('/administrasi');
    }
  }, [userRole]);

  if (isLoadingDashboard || isLoadingProfile) {
    return <LoadingSpinner />;
  }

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
      <PopupAdministration lookup={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};
