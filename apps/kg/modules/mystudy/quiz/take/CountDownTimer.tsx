'use client';

import { BsExclamationCircleFill } from 'react-icons/bs';
import { TQuizQuestionsAnswers } from '../../../../types/quiz';
import React, { useEffect, useState } from 'react';

const CountdownTimer: React.FC<{ duration: number }> = ({ duration }) => {
  const [remainingTime, setRemainingTime] = useState(duration);

  useEffect(() => {
    setRemainingTime(() => {
      if (typeof window !== 'undefined') {
        const storedEndTime = localStorage.getItem('endTime');

        if (storedEndTime) {
          const endTime = parseInt(storedEndTime, 10);
          const currentTime = Date.now();

          if (endTime > currentTime) {
            // Calculate the remaining time based on the stored end time
            return Math.floor((endTime - currentTime) / 1000);
          }
        }

        // If there's no stored end time or it has expired, set a new end time
        const newEndTime = Date.now() + duration * 1000;
        localStorage.setItem('endTime', newEndTime.toString());
        return duration;
      } else {
        return duration;
      }
    });
  }, [duration]);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      // Decrease the remaining time by 1 second
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 1);
    }, 1000);

    // Clear the timer when the component unmounts
    return () => clearInterval(timerInterval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60);
    const secondsLeft = seconds % 60;
    return `${hours}:${minutes}:${
      secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft
    }`;
  };

  return (
    <div>
      {/* <h2>{quizData.title}</h2> */}
      <div className="text-red-700 bg-red-200 flex gap-2 w-fit py-3 px-5 rounded-lg text-sm items-center">
        <BsExclamationCircleFill className="text-red-700 w-5 h-5" /> Sisa Waktu:{' '}
        {formatTime(remainingTime)}
      </div>
    </div>
  );
};

export default CountdownTimer;
