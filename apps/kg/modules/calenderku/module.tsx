import { CalendarEvent } from '../../components/calenderku';
import React, { ReactElement, FC } from 'react';
import { acaraKampusBreadCumbs } from '../administration/constant';
import { BreadCrumb } from '../../components/bread-crumb';
import { BaseLayout } from '../../components/layouts/base/section';

interface Event {
  startDate: string;
  endDate: string;
  title: string;
  type: string;
}

export const Calenderku: FC = (): ReactElement => {
  const events: Event[] = [
    {
      startDate: '2023-09-10 10:11:00',
      endDate: '2023-09-11 10:11:00',
      title: 'Acara 1',
      type: 'Quiz',
    },
    {
      startDate: '2023-09-15 15:11:00',
      endDate: '2023-09-25 10:11:00',
      title: 'Acara 2',
      type: 'Meeting',
    },
    {
      startDate: '2023-09-26 10:11:00',
      endDate: '2023-09-26 10:11:00',
      title: 'Acara 2',
      type: 'Quiz',
    },
    {
      startDate: '2023-09-26 10:11:00',
      endDate: '2023-09-26 10:11:00',
      title: 'Acara 2',
      type: 'Meeting',
    },
    {
      startDate: '2023-09-15 15:11:00',
      endDate: '2023-09-25 10:11:00',
      title: 'Acara 2',
      type: 'Meeting',
    },
  ];

  return (
    <>
      <BaseLayout title="Kalenderku">
        <div className="bg-[#F5F5F5]">
          <div className=" w-full pb-[249px] max-w-[1440px] mx-auto">
            <BreadCrumb items={acaraKampusBreadCumbs} />
            <CalendarEvent events={events} />
          </div>
        </div>
      </BaseLayout>
    </>
  );
};
