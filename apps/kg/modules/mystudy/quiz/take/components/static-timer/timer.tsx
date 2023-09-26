'use client';

import { FC, ReactElement } from 'react';
import InfoIcon from '../../../assets/info.svg';
import Image from 'next/image';
import { useTimerByGlobalState } from './hooks';
import { TQuizStaticTimerProps } from './types';

export const QuizStaticTimer: FC<TQuizStaticTimerProps> = ({
  isFromLocalStorage,
}): ReactElement => {
  const { getTimerByGlobalState } = useTimerByGlobalState();
  let hours = '',
    minutes = '',
    seconds = '',
    isComplete = false;
  if (!isFromLocalStorage) {
    hours = getTimerByGlobalState.hours;
    minutes = getTimerByGlobalState.minutes;
    seconds = getTimerByGlobalState.seconds;
    isComplete = getTimerByGlobalState.isComplete;
  }

  return (
    <div className="bg-error-100 rounded-md shadow-sm">
      <p className="flex items-center gap-x-2 w-fit p-3 text-warning-500 text-base font-normal">
        {!isComplete ? (
          <>
            <Image
              src={'/icons/info.svg'}
              width={24}
              height={24}
              alt="Timer Icon"
            />
            <span>Sisa waktu:</span>
            <span>
              {hours}:{minutes}:{seconds}
            </span>
          </>
        ) : (
          <span>Opps.. Waktu habis</span>
        )}
      </p>
    </div>
  );
};
