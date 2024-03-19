import { FC, ReactElement } from 'react';
import { RequestCalendarData } from '../../../hooks/kalenderku/hook';
import BannerSection from './banner';
import { CalendarSection } from './calendar';
import { ProgressSection } from './progress';

export const ContentSection: FC = (): ReactElement => {
  const { data: DataCalendar } = RequestCalendarData();
  const Calendar: any = DataCalendar?.data;

  return (
    <div className="flex flex-col w-full col-span-3 lg:col-span-3  xl:col-span-2">
      <div className="flex gap-y-6 gap-x-3 w-full flex-wrap lg:flex-nowrap mb-6">
        {/* <TaskSection />
        <EventSection /> */}
        <BannerSection />
      </div>
      <ProgressSection />
      <CalendarSection events={Calendar} />
    </div>
  );
};
