'use client';

import { BsExclamationCircleFill } from 'react-icons/bs';
import React, { useEffect, useState } from 'react';
import { useRemainingTimeQuiz } from '../../../../hooks/mystudy/quiz/hook';

type TCountdownTimer = {
  duration: number;
  onSubmit: () => void;
  isAlreadySubmit: boolean;
  id: string;
};

const CountdownTimer: React.FC<TCountdownTimer> = ({
  duration,
  onSubmit,
  isAlreadySubmit,
  id,
}) => {
  const [remainingTime, setRemainingTime] = useState(0);
  const { setRemainingTime: setGlobalRemaingTime } = useRemainingTimeQuiz();

  useEffect(() => {
    if (isAlreadySubmit) return;
    setRemainingTime(() => {
      if (typeof window !== 'undefined' && id) {
        const storedEndTime = localStorage.getItem(`endTime-${id}`);

        if (storedEndTime) {
          const endTime = parseInt(storedEndTime, 10);
          const currentTime = Date.now();

          if (endTime > currentTime) {
            // Calculate the remaining time based on the stored end time
            setGlobalRemaingTime(Math.floor((endTime - currentTime) / 1000));
            return Math.floor((endTime - currentTime) / 1000);
          }
        }

        // If there's no stored end time or it has expired, set a new end time
        const newEndTime = Date.now() + duration * 1000;
        localStorage.setItem(`endTime-${id}`, newEndTime.toString());
        setGlobalRemaingTime(duration);
        return duration;
      } else {
        setGlobalRemaingTime(duration);
        return duration;
      }
    });
  }, [duration, id, isAlreadySubmit, setGlobalRemaingTime]);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      // Decrease the remaining time by 1 second
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 1);
    }, 1000);

    // Clear the timer when the component unmounts
    return () => {
      clearInterval(timerInterval);

      if (remainingTime <= 0) {
        // submit when time is up
        onSubmit();
      }
    };
  }, [onSubmit, remainingTime]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60);
    const secondsLeft = seconds % 60;
    if (seconds <= 0) {
      return '00:00:00';
    }
    return `${hours}:${minutes}:${
      secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft
    }`;
  };

  return (
    <div>
      <div className="text-red-700 bg-red-200 flex gap-2 w-fit py-3 px-5 rounded-lg text-sm items-center">
        <BsExclamationCircleFill className="text-red-700 w-5 h-5" /> Sisa Waktu:{' '}
        {formatTime(remainingTime)}
      </div>
    </div>
  );
};

export default CountdownTimer;
