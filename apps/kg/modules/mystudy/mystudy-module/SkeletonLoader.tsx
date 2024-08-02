import React from 'react';

const SkeletonCard = () => (
  <div className="rounded-lg px-6 lg:px-4 shadow-xl h-[440px] relative flex auto p-4 bg-white border flex-col gap-2">
    <div className="bg-gray-300 h-52 w-full rounded-lg mb-4"></div>
    <div className="flex space-x-2 mb-4">
      <div className="bg-gray-300 h-6 w-24 rounded"></div>
      <div className="bg-gray-300 h-6 w-20 rounded"></div>
      <div className="bg-gray-300 h-6 w-24 rounded"></div>
    </div>
    <div className="bg-gray-300 h-4 w-3/4 rounded mb-2"></div>
    <div className="bg-gray-300 h-4 w-full rounded mb-4"></div>
    <div className="bg-gray-300 h-4 w-1/2 rounded mb-4"></div>
    <div className="flex items-center w-full">
      <div className="w-[65%] lg:w-[80%]">
        <div className="flex w-full bg-neutral-350 rounded-full h-2.5">
          <div className="bg-gray-400 h-2.5 rounded-full w-[60%] animate-pulse"></div>
        </div>
      </div>
      <div className="bg-gray-200 h-4 w-[35%] lg:w-[20%] rounded animate-pulse ml-auto"></div>
    </div>
  </div>
);

const SkeletonLoader = () => (
  <div className="w-full mx-auto mt-5">
    <div className="bg-gray-200 h-14 rounded-lg mb-10 animate-pulse"></div>
    <div className="relative grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-y-7 gap-x-9 mt-[30px] pb-40">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  </div>
);

export default SkeletonLoader;