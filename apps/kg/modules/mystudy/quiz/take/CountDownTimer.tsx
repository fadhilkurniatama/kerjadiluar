import { BsExclamationCircleFill } from 'react-icons/bs';
import { TQuizQuestionsAnswers } from '../../../../types/quiz';
import React, { useEffect, useState } from 'react';

interface TQuizTakeItem {
  type: string;
  duration: number;
  questions_answers: Array<TQuizQuestionsAnswers>;
}

const CountdownTimer: React.FC<{ quizData: TQuizTakeItem }> = ({
  quizData,
}) => {
  const [remainingTime, setRemainingTime] = useState(quizData.duration);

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
