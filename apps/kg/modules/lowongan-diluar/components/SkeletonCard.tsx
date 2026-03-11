'use client';

import { FC, ReactElement } from 'react';

export const SkeletonCard: FC = (): ReactElement => {
  return (
    <div className="group flex flex-col sm:flex-row bg-[#FCF9F2] rounded-[24px] overflow-hidden border-2 border-neutral-200 animate-pulse">
      {/* Left Panel Skeleton */}
      <div className="w-full sm:w-[42%] bg-neutral-300 p-6 lg:p-8 relative flex flex-col items-center text-center overflow-hidden shrink-0">
        <div className="w-16 h-16 bg-neutral-400 rounded-full mb-6"></div>
        <div className="w-20 h-3 bg-neutral-400 rounded mb-3"></div>
        <div className="w-32 h-6 bg-neutral-400 rounded mb-5"></div>
        <div className="w-24 h-4 bg-neutral-400 rounded mt-auto"></div>
      </div>

      {/* Right Panel Skeleton */}
      <div className="flex-1 p-6 lg:p-8 relative min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-8">
            <div className="flex flex-col gap-2">
              <div className="w-24 h-3 bg-neutral-200 rounded"></div>
              <div className="w-32 h-6 bg-neutral-200 rounded"></div>
            </div>
            <div className="w-16 h-6 bg-neutral-200 rounded"></div>
          </div>

          <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="w-20 h-3 bg-neutral-200 rounded"></div>
                <div className="w-28 h-4 bg-neutral-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-5 border-t border-neutral-200 flex justify-between items-center">
          <div className="w-6 h-6 bg-neutral-200 rounded"></div>
          <div className="w-24 h-4 bg-neutral-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};
