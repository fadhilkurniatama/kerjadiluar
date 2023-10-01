'use client';
import React, { useState } from 'react';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { MdOutlineKeyboardArrowLeft } from 'react-icons/md';
import { TCalendarItems } from '../../types';
import { RiFlag2Fill } from 'react-icons/ri';
import { Console } from 'console';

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

  const daysOfWeek = [
    'Minggu',
    'Senin',
    'Selasa',
    'Rabu',
    'Kamis',
    'Jumat',
    'Sabtu',
  ];
  const dayName = daysOfWeek[currentDate.getDay()];

  const handleEventClick = (event: TCalendarItems | undefined) => {
    if (event) {
      // Filter semua acara yang cocok dengan tanggal yang sama
      const selectedEvents = events
        ? events.filter((e) => e.startAt === event.startAt)
        : [];

      // Assuming you have state variables like 'setDataAllSelect' and 'setSelectedEvent'
      setDataAllSelect(selectedEvents); // Set selectedEvents to state
      setSelectedEvent(event); // Set the clicked event to state
    }
  };

  console.log(dataAllSelect);
  console.log(selectedEvent);

  const daysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const renderInformationDate = () => {
    if (!selectedEvent)
      return (
        <div className="flex flex-col justify-center items-center align-center lg:justify-end lg:items-end lg:align-end">
          <span className="text-[25px] lg:text-[35px] ">
            {new Date().getDate()} {getMonthName(new Date())}
          </span>
          <span className="text-[20px] lg:text-[27px]">
            {getDayName(new Date())}
          </span>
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
        <div className="flex flex-col justify-center items-center align-center lg:justify-end lg:items-end lg:align-end">
          <span className="text-[25px] lg:text-[35px] ">
            {startDay} {startMonthName}
          </span>
          <span className="text-[20px] lg:text-[27px]">{startDayName}</span>
        </div>
      );
    } else {
      return (
        <div className="flex flex-col justify-center items-center align-center lg:justify-end lg:items-end lg:align-end">
          <span className="text-[25px] lg:text-[35px] ">
            {startDay} - {endDay}
          </span>
          <span className="text-[25px] lg:text-[35px] ">{endMonthName}</span>
          <span className="text-[20px] lg:text-[27px]">
            {startDayName} - {endDayName}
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
          <div className="flex justify-center items-center order-last lg:order-first">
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
            <button
              className={`${
                eventsForDay[0].type === 'QUIZ'
                  ? 'bg-[#2D9A41]'
                  : eventsForDay[0].type === 'MEETING'
                  ? 'bg-[#0B568D]'
                  : 'bg-[#D63649]'
              }  p-[8px] lg:p-2 absolute -top-[2px] lg:top-[43px] rounded-full`}
            ></button>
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

      const isTodayDate = isToday(currentDayDate);

      // Check if the currentDayDate is from a different month
      const isDifferentMonth =
        currentDayDate.getMonth() !== currentDate.getMonth();

      days.push(
        <div
          key={i}
          className={`flex flex-col lg:p-2 pt-10 h-[300px] lg:h-[420px] justify-center items-center ${
            i === 6 ? '' : 'border-r-2'
          } }`}
        >
          <div className="justify-center items-center flex">
            <div
              className={`text-md ${
                isTodayDate ? '' : isDifferentMonth ? 'text-gray-400' : ''
              }`}
            >
              {currentDayDate.getDate()}
            </div>
          </div>
          {eventsForDay.length > 0 ? (
            <div
              className={`${isTodayDate ? 'bg-blue-500' : ''} ${
                eventsForDay[0].type === 'QUIZ'
                  ? 'bg-[#2D9A41]'
                  : eventsForDay[0].type === 'MEETING'
                  ? 'bg-[#0B568D]'
                  : 'bg-[#D63649]'
              } h-full w-full text-[14px] font-normal break-words py-3   text-white  text-center rounded-md `}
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

  const renderDayView = (selectedDay: any) => {
    const currentDayDate = new Date(currentDate);
    currentDayDate.setDate(currentDate.getDate() + selectedDay);

    const timeSlots = [];

    // Create an array to represent time slots for the day
    const timeSlotStarts = [
      '00:00',
      '01:00',
      '02:00',
      '03:00',
      '04:00',
      '05:00',
      '06:00',
      '07:00',
      '08:00',
      '09:00',
      '10:00',
      '11:00',
      '12:00',
      '13:00',
      '14:00',
      '15:00',
      '16:00',
      '17:00',
      '18:00',
      '19:00',
      '20:00',
      '21:00',
      '22:00',
      '23:00',
    ];

    for (let i = 0; i < timeSlotStarts.length; i++) {
      const startTime = new Date(currentDayDate);
      const endTime = new Date(currentDayDate);

      // Set the start and end times for the time slot
      const [startHour, startMinute] = timeSlotStarts[i].split(':');
      startTime.setHours(parseInt(startHour), parseInt(startMinute), 0, 0);
      endTime.setHours(
        parseInt(startHour),
        parseInt(startMinute) + 59,
        59,
        999
      );

      // Filter events that fall within the current time slot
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
          className={`day p-2 ${
            i === 23 ? '' : 'border-r-2'
          } border-gray-200 h-[350px]  relative `}
          onClick={() => handleEventClick(eventsForTimeSlot[0])}
        >
          <div className="day-header">
            <div
              className={`day-number text-lg ${
                isTodayDate ? 'text-white' : ''
              }`}
            >
              {timeSlotStarts[i]}
            </div>
          </div>
          {isEventTime && (
            <div
              className={`
            ${isTodayDate ? 'bg-blue-500' : ''} ${
                eventsForTimeSlot[0].type === 'QUIZ'
                  ? 'bg-[#2D9A41]'
                  : eventsForTimeSlot[0].type === 'MEETING'
                  ? 'bg-[#0B568D]'
                  : 'bg-[#D63649]'
              } 
            event-title text-center text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2`}
            >
              <div>{eventsForTimeSlot[0].summary}</div>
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
    // Dapatkan tanggal hari ini dalam format yang sesuai dengan format tanggal event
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

    let eventsToRender: any[] = [];

    // Pastikan events dan dataAllSelect terinisialisasi dan memiliki data
    if (events && dataAllSelect) {
      eventsToRender =
        dataAllSelect.length > 0
          ? dataAllSelect
          : events.filter((event) => {
              // Ubah format tanggal event sesuai dengan format today
              const eventStartDate = new Date(event.startAt).toLocaleDateString(
                'id-ID',
                {
                  year: 'numeric',
                  month: 'numeric',
                  day: 'numeric',
                }
              );
              return eventStartDate === today;
            });
    }

    console.log(eventsToRender);

    if (eventsToRender.length === 0) {
      return (
        <div className=" mt-4 flex justify-center items-center">
          Tidak ada acara hari ini.
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-1 mt-4">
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
    <div className="mt-[40px] w-full lg:px-[170px]  md:px-[20px] px-3  mb-10">
      <div className="flex flex-col gap-2 lg:gap-8">
        <h1 className="text-center lg:text-[40px] md:text-[50px] dark:text-white text-black text-[30px] font-[700] ">
          Kalender Saya
        </h1>
        <h1 className="text-center text-[#A3A3A3] lg:text-[20px] lg:text-black md:text-black md:text-[20px] dark:text-white  text-[20px]  ">
          Semua agenda yang kamu lakukan di Kampus Gratis ada disini !
        </h1>
      </div>
      <div className="card bg-white flex lg:flex-col flex-col md:flex-col h-auto mt-[39px] w-full rounded-[8px]  overflow-hidden  grid grid-cols-3">
        <div className="col-span-3 lg:py-14 justify-center lg:col-span-2 md:col-span-2 flex-col gap-8 flex border-r-2  border-gray-200 lg:px-5">
          <div className="mt-5 flex justify-between items-center px-4">
            <div className="flex">
              <button
                className={`${
                  viewMode === 'day'
                    ? 'bg-[#0B568D] text-white'
                    : ' border-l-2 border-y-2 border-gray-700'
                } rounded-l-md lg:px-4 py-2 px-3 text-sm lg:text-md lg:py-2 `}
                onClick={() => toggleViewMode('day')}
                disabled={viewMode === 'day'}
              >
                Hari
              </button>
              <button
                className={` lg:px-4 py-2 px-3 text-sm lg:text-md lg:py-2  ${
                  viewMode === 'week'
                    ? 'bg-[#0B568D] text-white'
                    : 'border-y-2 border-gray-700'
                }`}
                onClick={() => toggleViewMode('week')}
                disabled={viewMode === 'week'}
              >
                Minggu
              </button>
              <button
                className={`lg:px-4 py-2 px-3 text-sm lg:text-md lg:py-2 rounded-r-md  ${
                  viewMode === 'month'
                    ? 'bg-[#0B568D] text-white'
                    : 'border-r-2 border-y-2 border-gray-700'
                }`}
                onClick={() => toggleViewMode('month')}
                disabled={viewMode === 'month'}
              >
                Bulan
              </button>
            </div>
            <button className="p-2 lg:p-3 bg-white rounded-full drop-shadow-[0_0_16px_rgba(0,0,0,0.20)]">
              <RiFlag2Fill size={20} color="#0B568D" />
            </button>
          </div>

          <div className=" flex flex-col items-center justify-between mb-4">
            <div className="flex gap-20">
              {viewMode === 'day' && (
                <div className="flex flex-col gap-5 justify-center items-center">
                  <div className="flex gap-5 justify-center items-center ">
                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={prevMonth}
                    >
                      <MdOutlineKeyboardArrowLeft size={25} />
                    </button>
                    <h2 className="lg:text-[40px] text-[30px] font-bold">
                      {getMonthName(currentDate)} {currentDate.getFullYear()}
                    </h2>

                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={nextMonth}
                    >
                      <MdOutlineKeyboardArrowRight size={25} />
                    </button>
                  </div>
                  <div className="flex gap-5 justify-center items-center">
                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={prevDay}
                    >
                      <MdOutlineKeyboardArrowLeft size={20} />
                    </button>

                    <h2 className="text-lg font-bold">
                      {dayName},{currentDate.getDate()}
                    </h2>

                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={nextDay}
                    >
                      <MdOutlineKeyboardArrowRight size={20} />
                    </button>
                  </div>
                </div>
              )}
              {viewMode === 'week' && (
                <div className="flex flex-col gap-5 justify-center items-center">
                  <div className="flex gap-5 justify-center items-center ">
                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={prevMonth}
                    >
                      <MdOutlineKeyboardArrowLeft size={25} />
                    </button>
                    <h2 className="lg:text-[40px] text-[30px] font-bold">
                      {getMonthName(currentDate)} {currentDate.getFullYear()}
                    </h2>

                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={nextMonth}
                    >
                      <MdOutlineKeyboardArrowRight size={25} />
                    </button>
                  </div>
                  <div className="flex gap-5 justify-center items-center">
                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                      onClick={prevWeek}
                    >
                      <MdOutlineKeyboardArrowLeft size={20} />
                    </button>

                    <h2 className="text-lg font-bold">
                      Minggu Ke -{Math.round(currentDate.getDate() / 7 + 1)}
                    </h2>

                    <button
                      className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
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
                        className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                        onClick={PrevYear}
                      >
                        <MdOutlineKeyboardArrowLeft size={25} />
                      </button>
                      <h2 className="text-[30px] lg:text-[40px] font-bold">
                        {currentDate.getFullYear()}
                      </h2>
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                        onClick={NextYear}
                      >
                        <MdOutlineKeyboardArrowRight size={25} />
                      </button>
                    </div>
                    <div className="flex justify-center items-center gap-5">
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
                        onClick={prevMonth}
                      >
                        <MdOutlineKeyboardArrowLeft size={20} />
                      </button>
                      <h2 className="text-lg font-bold">
                        {getMonthName(currentDate)} {currentDate.getFullYear()}
                      </h2>
                      <button
                        className="p-2 bg-white drop-shadow-[0_0_16px_rgba(0,0,0,0.20)] rounded-full"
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
            className={`grid grid-cols-7 text-[18px] font-bold ${
              viewMode === 'month' ? 'px-5  lg:px-16 ' : ''
            }`}
          >
            {viewMode === 'day' ||
              ('week' && (
                <>
                  <div
                    className={` flex  text-gray-400 font-bold justify-center items-center ${
                      viewMode == 'month' ? 'mb-4' : 'border-r-2'
                    }`}
                  >
                    Min
                  </div>
                  <div
                    className={` flex  text-gray-400 font-bold justify-center items-center ${
                      viewMode == 'month' ? 'mb-4' : 'border-r-2'
                    }`}
                  >
                    Sen
                  </div>
                  <div
                    className={` flex  text-gray-400 font-bold justify-center items-center ${
                      viewMode == 'month' ? 'mb-4' : 'border-r-2'
                    }`}
                  >
                    Sel
                  </div>
                  <div
                    className={` flex  text-gray-400 font-bold justify-center items-center ${
                      viewMode == 'month' ? 'mb-4' : 'border-r-2'
                    }`}
                  >
                    Rab
                  </div>
                  <div
                    className={` flex  text-gray-400 font-bold justify-center items-center ${
                      viewMode == 'month' ? 'mb-4' : 'border-r-2'
                    }`}
                  >
                    Kam
                  </div>
                  <div
                    className={` flex  text-gray-400 font-bold justify-center items-center ${
                      viewMode == 'month' ? 'mb-4' : 'border-r-2'
                    }`}
                  >
                    Jum
                  </div>
                  <div className="flex text-gray-400 font-bold justify-center items-center">
                    Sab
                  </div>
                </>
              ))}

            {renderDays()}
          </div>
        </div>
        <div className="flex flex-col justify-around md:justify-start lg:justify-start lg:gap-4 col-span-3 lg:col-span-1 md:col-span-1 px-2 py-4 lg:px-4 md:px-4  lg:py-4 md:py-4">
          <div className="py-4 lg:py-10  border-b-2 font-bold flex justify-center items-center align-center lg:justify-end lg:items-end lg:align-end md:justify-end md:items-end md:align-end">
            {renderInformationDate()}
          </div>
          <div
            className={`${dataAllSelect.length < 3 ? 'overflow-y-auto' : ''}
          `}
          >
            {RenderedCardEvent()}
          </div>
        </div>
      </div>
    </div>
  );
};
