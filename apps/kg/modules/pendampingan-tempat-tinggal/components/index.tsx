'use client';

import { FC, ReactElement } from 'react';
import Link from 'next/link';
import { FaCheckCircle, FaStar, FaUsers, FaHome, FaFlag } from 'react-icons/fa';
import { TAkomodasiItem } from '../../../hooks/pendampingan-tempat-tinggal/constant';

export const AkomodasiCard: FC<TAkomodasiItem> = (props): ReactElement => {
  const {
    id,
    name,
    type,
    country,
    city,
    monthlyPrice,
    priceNote,
    isFree,
    description,
    facilities,
    capacity,
    availableUnits,
    isRecommended,
  } = props;

  const typeColors = {
    Asrama: 'bg-blue-100 text-blue-700 border-blue-300',
    Apartemen: 'bg-purple-100 text-purple-700 border-purple-300',
    'Share House': 'bg-green-100 text-green-700 border-green-300',
  };

  // Availability badge color
  const getAvailabilityBadge = () => {
    if (availableUnits === 0) {
      return { text: 'Habis', color: 'bg-red-500 text-white' };
    } else if (availableUnits <= 10) {
      return {
        text: `${availableUnits} unit`,
        color: 'bg-orange-500 text-white',
      };
    } else {
      return {
        text: `${availableUnits} unit`,
        color: 'bg-green-500 text-white',
      };
    }
  };

  const availabilityBadge = getAvailabilityBadge();

  // Show max 4 facilities + count
  const displayFacilities = facilities.slice(0, 4);
  const remainingCount = facilities.length - 4;

  return (
    <Link
      href={`/pendampingan-tempat-tinggal/${id}`}
      className="relative bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-neutral-200 hover:border-red-base transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 block"
    >
      {/* Recommended Badge */}
      {isRecommended && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-yellow-400 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md z-10">
          <FaStar className="w-3 h-3" />
          <span>REKOMENDASI</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 border-b-2 border-neutral-200">
        {/* Type Badge */}
        <div className="mb-3">
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full border ${typeColors[type]}`}
          >
            <FaHome className="w-3 h-3" />
            {type}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-neutral-900 text-xl font-extrabold mb-2">{name}</h3>

        {/* Location */}
        <div className="flex items-center gap-2 text-neutral-600 text-[13px] mb-4">
          <FaFlag className="text-red-base" />
          <span>
            {city}, {country}
          </span>
        </div>

        {/* Price */}
        <div className="bg-white rounded-xl p-4 border-2 border-neutral-200">
          {isFree ? (
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold text-green-600">
                Gratis
              </span>
              <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full">
                GRATIS
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-extrabold text-red-base">
                  {monthlyPrice}
                </span>
                <span className="text-[12px] text-neutral-500">/bulan</span>
              </div>
              <p className="text-[12px] text-neutral-500">{priceNote}</p>
            </>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Description */}
        <p className="text-neutral-600 text-[13px] leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Facilities Chips */}
        <div className="mb-6">
          <h4 className="text-neutral-700 font-bold text-[12px] uppercase tracking-wide mb-3">
            Fasilitas
          </h4>
          <div className="flex flex-wrap gap-2">
            {displayFacilities.map((facility, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 bg-neutral-100 text-neutral-700 text-[11px] font-medium px-3 py-1 rounded-full border border-neutral-200"
              >
                <FaCheckCircle className="text-green-500 w-3 h-3" />
                {facility}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="inline-flex items-center bg-red-base text-white text-[11px] font-bold px-3 py-1 rounded-full">
                +{remainingCount} lainnya
              </span>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          {/* Capacity */}
          <div className="flex items-center gap-2">
            <FaUsers className="text-neutral-500 w-4 h-4" />
            <span className="text-neutral-700 text-[12px] font-medium">
              {capacity}
            </span>
          </div>

          {/* Availability Badge */}
          <span
            className={`text-[11px] font-bold px-3 py-1 rounded-full ${availabilityBadge.color}`}
          >
            {availabilityBadge.text}
          </span>
        </div>
      </div>
    </Link>
  );
};

// Loading Skeleton Component
export const AkomodasiCardSkeleton: FC = (): ReactElement => {
  return (
    <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-neutral-200 animate-pulse">
      <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 border-b-2 border-neutral-200">
        <div className="h-6 bg-neutral-200 rounded-full w-24 mb-3" />
        <div className="h-6 bg-neutral-300 rounded w-3/4 mb-2" />
        <div className="h-4 bg-neutral-200 rounded w-1/2 mb-4" />
        <div className="bg-white rounded-xl p-4 border-2 border-neutral-200">
          <div className="h-8 bg-neutral-200 rounded w-1/2" />
        </div>
      </div>
      <div className="p-6">
        <div className="h-4 bg-neutral-200 rounded w-full mb-2" />
        <div className="h-4 bg-neutral-200 rounded w-3/4 mb-4" />
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="h-6 bg-neutral-200 rounded-full w-20" />
          <div className="h-6 bg-neutral-200 rounded-full w-24" />
          <div className="h-6 bg-neutral-200 rounded-full w-16" />
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
          <div className="h-4 bg-neutral-200 rounded w-20" />
          <div className="h-6 bg-neutral-200 rounded-full w-16" />
        </div>
      </div>
    </div>
  );
};
