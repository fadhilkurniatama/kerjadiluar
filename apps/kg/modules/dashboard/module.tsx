'use client';

import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useProfile } from 'apps/kg/hooks/profile/hook';
import { redirect } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import { useGetAllAdministration } from '../../hooks/administration/hook';
import { useDashboardData, useGetDashboard } from '../../hooks/dashboard/hook';
import { TDashboardItem } from '../../types/dashboard';
import PopupAdministration from './administration-popup';
import { ContentSection } from './content';
import { SideBarSection } from './sidebar';

export const DashboardModule: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { data, isLoading: isLoadingDashboard } = useGetDashboard();
  const { data: getProfile } = useProfile();
  const { data: getAdministration, isLoading: isLoadingAdministration } =
    useGetAllAdministration();

  const statusAdministration = getAdministration?.data?.details.status;

  const { setDashboardData } = useDashboardData();

  console.log(getProfile);

  useEffect(() => {
    if (data) {
      setDashboardData(data?.data as TDashboardItem);
    }
  }, [data, setDashboardData]);

  useEffect(() => {
    if (
      statusAdministration === 'NOT_SUBMITTED' ||
      getAdministration?.data?.details === undefined
    ) {
      redirect('/administrasi');
    }
  }, [statusAdministration]);

  if (isLoadingDashboard || isLoadingAdministration) {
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
