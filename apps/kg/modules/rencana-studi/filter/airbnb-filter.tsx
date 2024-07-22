'use client';

import { useGetFilter } from '@kampus-gratis/apps/kg/hooks/rencana-studi/hooks';
import { TFilterData } from '@kampus-gratis/apps/kg/types/rencana-studi';
import { differenceInDays } from 'date-fns';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { BiSearch } from 'react-icons/bi';
import FilterModalStudyPlan from './modal-filter';
import { FaFilter } from 'react-icons/fa';
import { IoFilter } from 'react-icons/io5';

export default function FilterStudyPlan({ data }: { data: TFilterData }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const searchParams = useSearchParams();
  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams],
  );

  const defaultFaculty = data.faculties.find(
    (faculty) => faculty.name === 'Bisnis',
  );

  const defaultMajor = data.majors.find(
    (major) => major.name === 'Pembiayaan dan Optimalisasi Bisnis',
  );

  const router = useRouter();

  useEffect(() => {
    if (!params.has('faculty') || !params.has('major')) {
      params.set('faculty', defaultFaculty?.id || '');
      params.set('major', defaultMajor?.id || '');
      router.replace(`?${params.toString()}`);
    }
  }, [params, router]);

  const facultyParams = params.get('faculty') || '';
  const majorParams = params.get('major') || '';
  const semesterParams = params.get('semester') || '';
  const levelParams = params.get('level') || '';
  const creditParams = params.get('credit') || '';

  const facultyLabel = data.faculties.find(
    (faculty) => faculty.id === facultyParams,
  )?.name;

  const majorLabel = data.majors.find(
    (major) => major.id === majorParams,
  )?.name;

  return (
    <>
      <div
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="
        border-[1px]
        w-full
        md:w-auto
        py-2
        rounded-full
        shadow-sm
        hover:shadow-md
        transition
        cursor-pointer
    "
      >
        <div
          className="
            flex
            flex-row
            items-center
            justify-between
            "
        >
          <div
            className="
                text-sm
                font-semibold
                px-6
                "
          >
            {facultyLabel}
          </div>
          <div
            className="
                text-sm
                hidden
                sm:block
                font-semibold
                px-6
                border-l-[1px]
                flex-1
                text-center
            "
          >
            {majorLabel}
          </div>
          {semesterParams && (
            <div
              className="
                text-sm
                px-6
                text-gray-600
                border-l-[1px]
                flex
                flex-row
                items-center
                gap-3
                font-semibold
                "
            >
              <div className="hidden sm:block">Semester {semesterParams}</div>
            </div>
          )}
          {levelParams && (
            <div
              className="
                text-sm
                px-6
                text-gray-600
                border-l-[1px]
                flex
                flex-row
                items-center
                gap-3
                font-semibold
                "
            >
              <div className="hidden sm:block">Tingkatan {levelParams}</div>
            </div>
          )}
          {creditParams && (
            <div
              className="
                text-sm
                px-6
                text-gray-600
                border-l-[1px]
                flex
                flex-row
                items-center
                gap-3
                font-semibold
                "
            >
              <div className="hidden sm:block">{creditParams} SKS</div>
            </div>
          )}
          <div
            className="
                text-sm
                px-2
                text-gray-600
                flex
                flex-row
                items-center
                gap-3
                font-semibold
                "
          >
            <div
              className="
                    p-2
                    bg-blue-base
                    rounded-full
                    text-white
                   "
            >
              <IoFilter size={18} />
            </div>
          </div>
        </div>
      </div>
      <FilterModalStudyPlan
        isOpen={isFilterOpen}
        setIsOpen={() => setIsFilterOpen(false)}
        data={data}
        defaultFaculty={defaultFaculty}
        defaultMajor={defaultMajor}
      />
    </>
  );
}
