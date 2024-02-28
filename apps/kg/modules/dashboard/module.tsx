'use client';

import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { redirect } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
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
    return <LoadingSpinner />;
  }

  return (
    <>
      <SideBarSection />
      <ContentSection />
      <PopupAdministration lookup={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};
