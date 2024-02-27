'use client';

import { redirect } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useDashboardData, useGetDashboard } from '../../hooks/dashboard/hook';
import { TDashboardItem } from '../../types/dashboard';
import PopupAdministration from './administration-popup';
import { ContentSection } from './content';
import { SideBarSection } from './sidebar';

export const DashboardModule: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { data: getDashboard, isLoading: isLoadingDashboard } =
    useGetDashboard();

  const userRole = getDashboard?.data?.profile?.role;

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

  if (isLoadingDashboard) {
    return (
      <>
        <Skeleton
          height={500}
          className="!rounded-xl"
          containerClassName="row-span-2 md:col-span-1 col-span-3"
        />
        <Skeleton
          height={300}
          className="!rounded-xl"
          count={2}
          containerClassName="gap-1 flex mt-1 md:col-span-2 col-span-3"
        />
        <Skeleton
          height={300}
          className="!rounded-xl"
          containerClassName="mt-2 md:col-span-2 col-span-3"
        />
      </>
    );
  }

  return (
    <>
      <SideBarSection />
      <ContentSection />
      <PopupAdministration lookup={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};
