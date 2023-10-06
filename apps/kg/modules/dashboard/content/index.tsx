import { FC, ReactElement } from 'react';
import { TaskSection } from './task-event/task';
import { EventSection } from './task-event/event';
import { ProgressSection } from './progress';
import { CalendarSection } from './calendar';
import {
  RequestCalendarData,
  useCalendarDataState,
} from '../../../hooks/kalenderku/hook';

export const ContentSection: FC = (): ReactElement => {
  const { data: DataCalendar } = RequestCalendarData();
  const Calendar: any = DataCalendar?.data;

  console.log(Calendar);
  return (
    <div className="flex flex-col w-full col-span-3 lg:col-span-3  xl:col-span-2">
      <div className="flex gap-y-6 gap-x-3 w-full flex-wrap lg:flex-nowrap mb-6">
        <TaskSection />
        <EventSection />
      </div>
      <ProgressSection />
      <CalendarSection events={Calendar} />
    </div>
  );
};
