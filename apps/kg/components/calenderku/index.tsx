'use client';
import React, { useState } from 'react';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { MdOutlineKeyboardArrowLeft } from 'react-icons/md';
import { TCalendarItems } from '../../types';

interface CalendarProps {
  events: TCalendarItems[];
}

export const CalendarEvent: React.FC<CalendarProps> = ({ events }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const [dataAllSelect, setDataAllSelect] = useState<TCalendarItems[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<TCalendarItems | null>(
    null
  );

  const handleEventClick = (event: TCalendarItems | undefined) => {
    if (event) {
      // Filter semua acara yang cocok dengan tanggal yang sama
      const selectedEvents = events
        ? events.filter((e) => e.startAt === event.endAt)
        : [];
      setDataAllSelect(selectedEvents);
      setSelectedEvent(event);
    }
  };

  console.log(dataAllSelect);

  const daysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const renderInformationDate = () => {
    if (!selectedEvent)
      return (
        <div className="flex flex-col justify-end items-end align-end">
          <span className="text-[35px]">
            {new Date().getDate()} {getMonthName(new Date())}
          </span>
          <span className="text-[27px]">{getDayName(new Date())}</span>
        </div>
      ); // Pastikan ada event yang terpilih

    const startDateComponents = selectedEvent.startAt.split(' ');
    const endDateComponents = selectedEvent.endAt.split(' ');

    const startDate = startDateComponents; // Tanggal Start Date
    const endDate = endDateComponents; // Tanggal End Date

    const startYear = new Date(selectedEvent.startAt).getFullYear();
    const endYear = new Date(selectedEvent.endAt).getFullYear();

    const startMonth = new Date(selectedEvent.startAt).getMonth();
    const endMonth = new Date(selectedEvent.endAt).getMonth();

    const startDay = new Date(selectedEvent.startAt).getDate();
    const endDay = new Date(selectedEvent.endAt).getDate();

    const monthNames = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];

    const dayNames = [
      'Minggu',
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat',
      'Sabtu',
    ];

    const startMonthName = monthNames[startMonth];
    const endMonthName = monthNames[endMonth];

    const startDayName = dayNames[new Date(selectedEvent.startAt).getDay()];
    const endDayName = dayNames[new Date(selectedEvent.endAt).getDay()];
    console.log(startDayName);
    if (startDayName === endDayName) {
      return (
        <div className="flex flex-col justify-end items-end align-end">
          <span className="text-[35px]s">
            {startDay} {endMonthName}
          </span>
          <span className="text-[27px]">{startDayName}</span>
        </div>
      );
    } else {
      return (
        <div className="flex flex-col justify-end items-end align-end">
          <span className="text-[35px]">
            {startDay}- {endDay} {endMonthName}
          </span>
          <span className="text-[27px]">
            {startDayName}-{endDayName}
          </span>
        </div>
      );
    }
  };

  const getMonthName = (date: Date) => {
    return date.toLocaleString('id-ID', { month: 'long' });
  };

  const getDayName = (date: Date) => {
    return date.toLocaleString('id-ID', { weekday: 'long' });
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isEventInRange = (date: Date, event: TCalendarItems) => {
    const startDate = new Date(event.startAt);
    const endDate = new Date(event.endAt);

    // Set time to 00:00:00 for startDate and 23:59:59 for endDate
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    return date >= startDate && date <= endDate;
  };
  const PrevYear = () => {
    const prevYearDate = new Date(currentDate);
    prevYearDate.setFullYear(prevYearDate.getFullYear() - 1);
    setCurrentDate(prevYearDate);
  };

  const NextYear = () => {
    const nextYearDate = new Date(currentDate);
    nextYearDate.setFullYear(nextYearDate.getFullYear() + 1);
    setCurrentDate(nextYearDate);
  };

  const prevMonth = () => {
    const prevMonthDate = new Date(currentDate);
    prevMonthDate.setMonth(prevMonthDate.getMonth() - 1);
    setCurrentDate(prevMonthDate);
  };

  const nextMonth = () => {
    const nextMonthDate = new Date(currentDate);
    nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);
    setCurrentDate(nextMonthDate);
  };

  const prevWeek = () => {
    const prevWeekDate = new Date(currentDate);
    prevWeekDate.setDate(prevWeekDate.getDate() - 7);
    setCurrentDate(prevWeekDate);
  };

  const nextWeek = () => {
    const nextWeekDate = new Date(currentDate);
    nextWeekDate.setDate(nextWeekDate.getDate() + 7);
    setCurrentDate(nextWeekDate);
  };

  const prevDay = () => {
    const prevDayDate = new Date(currentDate);
    prevDayDate.setDate(prevDayDate.getDate() - 1);
    setCurrentDate(prevDayDate);
  };

  const nextDay = () => {
    const nextDayDate = new Date(currentDate);
    nextDayDate.setDate(nextDayDate.getDate() + 1);
    setCurrentDate(nextDayDate);
  };

  const toggleViewMode = (mode: 'month' | 'week' | 'day') => {
    setViewMode(mode);
    setSelectedDay(0);
  };

  const renderDays = () => {
    if (viewMode === 'month') {
      return renderMonthView();
    } else if (viewMode === 'week') {
      return renderWeekView();
    } else {
      return (
        <>
          <div className="flex overflow-x-auto col-span-7">
            {renderDayView(selectedDay)}
          </div>
        </>
      );
    }
  };

  const renderMonthView = () => {
    const daysCount = daysInMonth(currentDate);
    const firstDayOfMonth = getFirstDayOfMonth(currentDate);

    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      const prevMonthDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        daysInMonth(currentDate) - (firstDayOfMonth - i) + 2
      );

      days.push(
        <div
          key={`empty-prev-${i}`}
          className="text-gray-400 flex justify-center items-center "
        >
          <div className=" text-md">{prevMonthDate.getDate()}</div>
        </div>
      );
    }

    for (let i = 1; i <= daysCount; i++) {
      const currentDayDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        i
      );
      const eventsForDay = events
        ? events.filter((event) => isEventInRange(currentDayDate, event))
        : [];

      const isTodayDate = isToday(currentDayDate);

      days.push(
        <div
          key={i}
          className={`flex justify-center items-center w-[100%] h-[60px] flex-col relative `}
          onClick={() => handleEventClick(eventsForDay[0])} // Add onClick handler
        >
          <div className="flex justify-center items-center">
            <div
              className={` text-md ${
                isTodayDate
                  ? 'text-white px-2 py-1 bg-blue-600 rounded-full '
                  : ''
              }`}
            >
              {i}
            </div>
          </div>
          {eventsForDay.length > 0 && (
            <button className="absolut p-2 rounded-full bg-[#e5e5]"></button>
          )}
        </div>
      );
    }

    const nextMonthDaysToAdd =
      6 -
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        daysCount
      ).getDay();

    for (let i = 1; i <= nextMonthDaysToAdd; i++) {
      const nextMonthDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        i
      );

      days.push(
        <div
          key={`empty-next-${i}`}
          className="text-gray-400 flex justify-center items-center "
        >
          <div className="day-number text-lg">{nextMonthDate.getDate()}</div>
        </div>
      );
    }

    return days;
  };

  const renderWeekView = () => {
    const firstDayOfWeek = new Date(currentDate);
    firstDayOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    const lastDayOfWeek = new Date(firstDayOfWeek);
    lastDayOfWeek.setDate(firstDayOfWeek.getDate() + 6);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const currentDayDate = new Date(firstDayOfWeek);
      currentDayDate.setDate(firstDayOfWeek.getDate() + i);
      const eventsForDay = events
        ? events.filter((event) => isEventInRange(currentDayDate, event))
        : [];

      console.log(eventsForDay);
      const isTodayDate = isToday(currentDayDate);

      days.push(
        <div
          key={i}
          className={`flex flex-col p-2 pt-10 h-[420px] justify-center items-center ${
            i === 6 ? '' : 'border-r-2'
          } }`}
          // Add onClick handler
        >
          <div className="justify-center items-center flex">
            <div className={`text-md ${isTodayDate ? '' : ''}`}>
              {currentDayDate.getDate()}
            </div>
          </div>
          {eventsForDay.length > 0 ? (
            <div
              className={`${isTodayDate ? 'bg-blue-500' : ''} ${
                eventsForDay[0].type === 'QUIZ'
                  ? 'bg-green-500'
                  : eventsForDay[0].type === 'MEETING'
                  ? 'bg-blue-500'
                  : 'bg-red-500'
              } h-full w-full event-title text-center rounded-md `}
              onClick={() => handleEventClick(eventsForDay[0])}
            >
              {eventsForDay[0].summary}
            </div>
          ) : (
            <div className={` h-full w-full event-title text-center`}></div>
          )}
        </div>
      );
    }

    return days;
  };

  const renderDayView = (selectedDay: number) => {
    const currentDayDate = new Date(currentDate);
    currentDayDate.setDate(currentDate.getDate() + selectedDay);

    const timeSlots = [];
    for (let i = 0; i < 24; i++) {
      const startTime = new Date(currentDayDate);
      startTime.setHours(i, 0, 0, 0);
      const endTime = new Date(currentDayDate);
      endTime.setHours(i, 59, 59, 999);

      const eventsForTimeSlot = events
        ? events.filter(
            (event) =>
              new Date(event.startAt) <= endTime &&
              new Date(event.endAt) >= startTime
          )
        : [];

      const isTodayDate = isToday(currentDayDate);

      const isEventTime = eventsForTimeSlot.length > 0;

      timeSlots.push(
        <div
          key={i}
          className={`day p-2 border border-gray-200 relative ${
            isTodayDate ? 'bg-blue-500' : ''
          } ${isEventTime ? 'bg-green-500' : ''}`}
          onClick={() => handleEventClick(eventsForTimeSlot[0])} // Add onClick handler
        >
          <div className="day-header">
            <div
              className={`day-number text-lg ${
                isTodayDate ? 'text-white' : ''
              }`}
            >
              {i}:00
            </div>
          </div>
          {isEventTime && (
            <div className="event-title text-center text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {eventsForTimeSlot[0].summary}
            </div>
          )}
          {i === 0 && (
            <div className="event-range-day absolute top-0 left-0 bg-green-500 text-white font-bold p-1">
              Hari
            </div>
          )}
        </div>
      );
    }

    return timeSlots;
  };

  const firstDayOfWeek = new Date(currentDate);
  firstDayOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
  const lastDayOfWeek = new Date(firstDayOfWeek);
  lastDayOfWeek.setDate(firstDayOfWeek.getDate() + 6);

  const RenderedCardEvent = () => {
    const today = new Date().toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    });

    const getTimeString = (date: any) => {
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${hours}.${minutes}`;
    };

    let eventsToRender: any = [];

    if (events) {
      eventsToRender =
        dataAllSelect.length > 0
          ? dataAllSelect
          : events.filter((event) => {
              const eventStartDate = new Date(
                event.startAt
              )?.toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
              });
              return eventStartDate === today;
            });
    }

    console.log(eventsToRender);

    if (eventsToRender.length === 0) {
      return (
        <div className="text-[YourFallbackTextColorHere]">
          Tidak ada acara hari ini.
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-1">
        {eventsToRender.map((event: any, i: any) => (
          <div
            key={i}
            className={` py-4 px-6 text-white rounded-md flex flex-col gap-2
              ${
                event.type === 'QUIZ'
                  ? 'bg-[#2D9A41]'
                  : event.type === 'MEETING'
                  ? 'bg-[#0B568D]'
                  : 'bg-[#D63649]'
              }
            `}
          >
            <span className="text-[14px]">
              {getTimeString(new Date(event.startAt))}-
              {getTimeString(new Date(event.endAt))}
            </span>
            <h1 className="font-bold text-[14px]">{event.summary}</h1>
            <h1 className="text-[14px]">{event.type}</h1>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="mt-[40px] w-full lg:px-[170px] md:px-[100px] px-3  mb-10">
      <div className="flex-flex-col gap-8">
        <h1 className="text-center lg:text-[40px] md:text-[50px] dark:text-white text-black text-[30px] font-[700] rounded-[8px]">
          Kalender Saya
        </h1>
        <h1 className="text-center lg:text-[20px] md:text-[50px] dark:text-white text-black text-[30px]  rounded-[8px]">
          Semua agenda yang kamu lakukan di Kampus Gratis ada disini !
        </h1>
      </div>
      <div className="card bg-white h-screen mt-[39px] w-full rounded-[8px] overflow-hidden  grid grid-cols-3">
        <div className="col-span-2 flex-col gap-8 flex border-r-2  border-gray-200 py-10 px-5">
          <div className="flex">
            <button
              className="border-l-2 border-y-2 rounded-l-md px-4 py-2 border-gray-700"
              onClick={() => toggleViewMode('day')}
              disabled={viewMode === 'day'}
            >
              Hari
            </button>
            <button
              className="border-2 px-4 py-2 border-gray-700"
              onClick={() => toggleViewMode('week')}
              disabled={viewMode === 'week'}
            >
              Minggu
            </button>
            <button
              className="border-r-2 border-y-2 rounded-r-md px-4 py-2 border-gray-700"
              onClick={() => toggleViewMode('month')}
              disabled={viewMode === 'month'}
            >
              Bulan
            </button>
          </div>
          <div className="calendar-header flex flex-col items-center justify-between mb-4">
            <div className="flex gap-20">
              {viewMode === 'day' && (
                <>
                  <button className="btn" onClick={prevDay}>
                    Hari Sebelumnya
                  </button>
                  <h2 className="text-lg font-semibold">
                    {currentDate.getDate()}
                    {getMonthName(currentDate)} {currentDate.getFullYear()}
                  </h2>
                  <button className="btn" onClick={nextDay}>
                    Hari Berikutnya
                  </button>
                </>
              )}
              {viewMode === 'week' && (
                <div className="flex flex-col gap-5 justify-center items-center">
                  <div className="flex gap-5 justify-center items-center ">
                    <button
                      className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                      onClick={prevMonth}
                    >
                      <MdOutlineKeyboardArrowLeft size={25} />
                    </button>
                    <h2 className="text-[40px] font-bold">
                      {getMonthName(currentDate)} {currentDate.getFullYear()}
                    </h2>

                    <button
                      className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                      onClick={nextMonth}
                    >
                      <MdOutlineKeyboardArrowRight size={25} />
                    </button>
                  </div>
                  <div className="flex gap-5 justify-center items-center">
                    <button
                      className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                      onClick={prevWeek}
                    >
                      <MdOutlineKeyboardArrowLeft size={20} />
                    </button>

                    <h2 className="text-lg font-bold">
                      Minggu Ke -{Math.round(currentDate.getDate() / 7 + 1)}
                    </h2>

                    <button
                      className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                      onClick={nextWeek}
                    >
                      <MdOutlineKeyboardArrowRight size={20} />
                    </button>
                  </div>
                </div>
              )}
              {viewMode === 'month' && (
                <>
                  <div className="flex flex-col gap-8 justify-center items-center">
                    <div className="flex gap-5 justify-center items-center">
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                        onClick={PrevYear}
                      >
                        <MdOutlineKeyboardArrowLeft size={25} />
                      </button>
                      <h2 className="text-[40px] font-semibold">
                        {currentDate.getFullYear()}
                      </h2>
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                        onClick={NextYear}
                      >
                        <MdOutlineKeyboardArrowRight size={25} />
                      </button>
                    </div>
                    <div className="flex justify-center items-center gap-5">
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                        onClick={prevMonth}
                      >
                        <MdOutlineKeyboardArrowLeft size={20} />
                      </button>
                      <h2 className="text-lg font-semibold">
                        {getMonthName(currentDate)} {currentDate.getFullYear()}
                      </h2>
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_8px_rgba(0,0,0,0.35)] rounded-full"
                        onClick={nextMonth}
                      >
                        <MdOutlineKeyboardArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          <div
            className={`grid grid-cols-7 ${
              viewMode === 'month' ? 'px-16 ' : ''
            }`}
          >
            {viewMode === 'day' ||
              ('week' && (
                <>
                  <div
                    className={`flex justify-center items-center ${
                      viewMode == 'month' ? '' : 'border-r'
                    }`}
                  >
                    Minggu
                  </div>
                  <div
                    className={`flex justify-center items-center ${
                      viewMode == 'month' ? '' : 'border-r'
                    }`}
                  >
                    Senin
                  </div>
                  <div
                    className={`flex justify-center items-center ${
                      viewMode == 'month' ? '' : 'border-r'
                    }`}
                  >
                    Selasa
                  </div>
                  <div
                    className={`flex justify-center items-center ${
                      viewMode == 'month' ? '' : 'border-r'
                    }`}
                  >
                    Rabu
                  </div>
                  <div
                    className={`flex justify-center items-center ${
                      viewMode == 'month' ? '' : 'border-r'
                    }`}
                  >
                    Kamis
                  </div>
                  <div
                    className={`flex justify-center items-center ${
                      viewMode == 'month' ? '' : 'border-r'
                    }`}
                  >
                    Jumat
                  </div>
                  <div className="flex justify-center items-center">Sabtu</div>
                </>
              ))}

            {renderDays()}
          </div>
        </div>
        <div className="flex flex-col px-4">
          <div className="py-10  border-b-2 font-bold flex justify-end items-end align-end">
            {renderInformationDate()}
          </div>
          <div
            className={`${dataAllSelect.length < 3 ? 'overflow-y-auto' : ''}
           py-4 `}
          >
            {RenderedCardEvent()}
          </div>
        </div>
      </div>
    </div>
  );
};
