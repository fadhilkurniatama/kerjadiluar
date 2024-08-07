'use client';
import { FC, Fragment, ReactElement, useState } from 'react';
import { BreadCrumb } from '../../components/bread-crumb';
import { BaseLayout } from '../../components/layouts/base/section';
import { RequestCalendarData } from '../../hooks/kalenderku/hook';
import { kalendarSayaBreadCumbs } from '../administration/constant';
import { Range } from 'react-date-range';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import CalendarEvent from './calendar';

export const Calenderku: FC = (): ReactElement => {
  const { data: DataCalendar } = RequestCalendarData();

  const Calendar: any = DataCalendar?.data;

  return (
    <>
      <BaseLayout title="Kalenderku">
        <div className="bg-[#f2f9ff]">
          <div className=" w-full pb-32 max-w-[1440px] mx-auto">
            <BreadCrumb items={kalendarSayaBreadCumbs} />
            <div className="w-full mx-auto px-16 bg-white py-8 rounded-lg shadow-sm">
              <h1 className="text-4xl font-bold text-start mb-4">
                Kalender Saya
              </h1>
              <CalendarEvent events={Calendar} />
            </div>
          </div>
        </div>
        <FooterCredit />
      </BaseLayout>
    </>
  );
};
