'use client';

import { Calendar } from '@umakantp/react-date-range';
import '@umakantp/react-date-range/dist/styles.css'; // main style file
import '@umakantp/react-date-range/dist/theme/default.css'; // theme css file
import { Fragment, useState } from 'react';
import { TCalendarItems } from '../../types';

interface CalendarProps {
  events: TCalendarItems[];
}

export default function CalendarEvent({ events }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filteredEvents, setFilteredEvents] = useState<TCalendarItems[]>([]);

  const isEventInRange = (date: Date, event: TCalendarItems) => {
    const startDate = new Date(event.startAt);
    const endDate = new Date(event.endAt);

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    return date >= startDate && date <= endDate;
  };

  const filterEvents = (date: Date) => {
    const filtered = events.filter((event) => {
      const start = new Date(event.startAt);
      const end = new Date(event.endAt);
      return date >= start && date <= end;
    });
    setFilteredEvents(filtered);
  };

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    filterEvents(date);
  };

  const getTimeString = (date: any) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}.${minutes}`;
  };

  return (
    <div className="flex gap-4">
      <Calendar
        className="rounded-lg !text-lg border shadow-md"
        color="#262626"
        date={selectedDate}
        onChange={handleDateChange}
        direction="vertical"
        dayContentRenderer={(day) => {
          const currentDayDate = new Date(
            day.getFullYear(),
            day.getMonth(),
            day.getDate()
          );
          const eventsForDay = events
            ? events.filter((event) => isEventInRange(currentDayDate, event))
            : [];
          return (
            <div
              className={`flex flex-col items-center justify-center rounded-full ${
                currentDayDate.getDate() === selectedDate.getDate() &&
                currentDayDate.getMonth() === selectedDate.getMonth() &&
                currentDayDate.getFullYear() === selectedDate.getFullYear()
                  ? ' text-white'
                  : 'text-black'
              } ${
                currentDayDate.getMonth() === selectedDate.getMonth() &&
                currentDayDate.getFullYear() === selectedDate.getFullYear()
                  ? 'font-semibold'
                  : 'text-gray-400'
              }`}
            >
              {day.getDate()}
              <span
                className={`
              w-6 h-1 rounded-full -translate-y-3
              ${
                eventsForDay.length > 0
                  ? eventsForDay[0].type === 'QUIZ'
                    ? 'bg-[#2D9A41]'
                    : eventsForDay[0].type === 'ASSIGNMENT'
                    ? 'bg-[#0B568D]'
                    : 'bg-[#D79210]'
                  : ''
              }
              `}
              ></span>
            </div>
          );
        }}
      />
      <div className="px-6">
        <h1 className="text-[24px] font-bold">
          {selectedDate.toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </h1>
        <div className="flex flex-col gap-1 mt-2 max-h-[500px] overflow-y-auto">
          {filteredEvents &&
            filteredEvents.map((event: any, i: any) => (
              <div
                key={i}
                className={`py-4 px-6 text-white rounded-md flex flex-col gap-2
            ${
              event.type === 'QUIZ'
                ? 'bg-[#2D9A41]'
                : event.type === 'ASSIGNMENT'
                ? 'bg-[#0B568D]'
                : 'bg-[#D79210]'
            }`}
              >
                <span className="text-[14px]">
                  {new Date(event.startAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: '2-digit',
                  })}
                  {' - '}
                  {new Date(event.endAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: '2-digit',
                  })}
                </span>
                <h1 className="font-bold text-[14px]">{event.summary}</h1>
                <div className="flex gap-2 justify-start items-center align-middle">
                  {event.type === 'ASSIGNMENT' && event.speaker !== null ? (
                    <Fragment>
                      <h1 className="text-[14px]">Pemateri :</h1>
                      <h1 className="font-semibold text-[14px]">
                        {event.speaker}
                      </h1>
                      <span className="text-[14px]">|</span>
                      <h1 className="text-[14px]">{event.place}</h1>
                    </Fragment>
                  ) : (
                    <Fragment>
                      <h1 className="text-[14px] font-semibold">
                        {event.type}
                      </h1>
                    </Fragment>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
