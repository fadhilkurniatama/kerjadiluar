'use client';
import { CalendarEvent } from '../../components/calenderku';
import React, { ReactElement, FC } from 'react';
import { kalendarSayaBreadCumbs } from '../administration/constant';
import { BreadCrumb } from '../../components/bread-crumb';
import { BaseLayout } from '../../components/layouts/base/section';
import {
  RequestCalendarData,
  useCalendarDataState,
} from '../../hooks/kalenderku/hook';
import { TCalendarItems } from '../../types';

export const Calenderku: FC = (): ReactElement => {
  const { data: DataCalendar } = RequestCalendarData();
  const Calendar: any = DataCalendar?.data;

  console.log(Calendar);

  // add type assertion here
  return (
    <>
      <BaseLayout title="Kalenderku">
        <div className="bg-[#F5F5F5]">
          <div className=" w-full pb-[249px] max-w-[1440px] mx-auto">
            <BreadCrumb items={kalendarSayaBreadCumbs} />
            <CalendarEvent events={Calendar} />
          </div>
        </div>
      </BaseLayout>
    </>
  );
};
