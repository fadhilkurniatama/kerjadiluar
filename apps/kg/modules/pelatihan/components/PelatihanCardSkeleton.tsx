import React from 'react';

export const PelatihanCardSkeleton: React.FC = () => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-full flex flex-col animate-pulse">
            {/* Thumbnail Skeleton */}
            <div className="relative aspect-video bg-gray-300">
                {/* Badge Skeletons */}
                <div className="absolute top-3 left-3">
                    <div className="w-16 h-6 bg-gray-400 rounded-full"></div>
                </div>
                <div className="absolute top-3 right-3">
                    <div className="w-20 h-6 bg-gray-400 rounded-full"></div>
                </div>
            </div>

            {/* Card Content Skeleton */}
            <div className="p-5 flex flex-col flex-1">
                {/* Title Skeleton */}
                <div className="mb-2 space-y-2">
                    <div className="w-full h-5 bg-gray-300 rounded"></div>
                    <div className="w-3/4 h-5 bg-gray-300 rounded"></div>
                </div>

                {/* Description Skeleton */}
                <div className="mb-4 space-y-2">
                    <div className="w-full h-4 bg-gray-200 rounded"></div>
                    <div className="w-5/6 h-4 bg-gray-200 rounded"></div>
                </div>

                {/* Instructor Skeleton */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-4 h-4 bg-gray-300 rounded"></div>
                    <div className="w-24 h-4 bg-gray-300 rounded"></div>
                </div>

                {/* Duration & Schedule Skeleton */}
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-20 h-4 bg-gray-300 rounded"></div>
                    <div className="w-28 h-4 bg-gray-300 rounded"></div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 my-3"></div>

                {/* Progress Bar Skeleton */}
                <div className="mt-auto">
                    <div className="w-full h-2 bg-gray-300 rounded-full mb-2"></div>
                    <div className="flex items-center justify-between">
                        <div className="w-24 h-4 bg-gray-300 rounded"></div>
                        <div className="w-12 h-4 bg-gray-300 rounded"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
