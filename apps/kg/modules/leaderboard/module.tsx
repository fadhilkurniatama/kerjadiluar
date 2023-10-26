'use client';
import React, { ReactElement } from 'react';
import { ContentSection } from './section/module';
import { leaderBoardBreadCumbs } from '../administration/constant';
import { BreadCrumb } from '../../components/bread-crumb';
import { BaseLayout } from '../../components/layouts/base/section';
import { useProfile } from '../../hooks/profile/hook';
import { LayoutFooter } from '../../components/footer/index';

export const LeaderBoardModules = (): ReactElement => {
  return (
    <>
      <BaseLayout title="Administrasi">
        <div className="bg-[#F5F5F5]">
          <div className=" w-full pb-[249px] max-w-[1440px] mx-auto">
            <BreadCrumb items={leaderBoardBreadCumbs} />
            <ContentSection />
          </div>
        </div>
      </BaseLayout>
      <LayoutFooter />
    </>
  );
};
