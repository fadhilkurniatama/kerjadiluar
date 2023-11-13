'use client';
import { FC, ReactElement } from 'react';
import { BreadCrumb } from '../../components/bread-crumb';
import { CalendarEvent } from '../../components/calenderku';
import { BaseLayout } from '../../components/layouts/base/section';
import { RequestCalendarData } from '../../hooks/kalenderku/hook';
import { kalendarSayaBreadCumbs } from '../administration/constant';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';

export const Calenderku: FC = (): ReactElement => {
  const { data: DataCalendar } = RequestCalendarData();
  const Calendar: any = DataCalendar?.data;

  return (
    <>
      <BaseLayout title="Kalenderku">
        <div className="bg-[#F5F5F5]">
          <div className=" w-full pb-32 max-w-[1440px] mx-auto">
            <BreadCrumb items={kalendarSayaBreadCumbs} />
            <CalendarEvent events={Calendar} />
          </div>
        </div>
        <FooterCredit />
      </BaseLayout>
    </>
  );
};
