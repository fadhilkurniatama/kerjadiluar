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
      <p>Time remaining: {formatTime(remainingTime)} seconds</p>
    </div>
  );
};

export default CountdownTimer;
