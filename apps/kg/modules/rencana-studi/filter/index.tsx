'use client';

import { Major, TFilterData } from '@kampus-gratis/apps/kg/types/rencana-studi';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { IoFilter } from 'react-icons/io5';
import FilterModalStudyPlan from './modal-filter';

export default function FilterStudyPlan({
  data,
  isFilterOpen,
  setIsFilterOpen,
}: {
  data: TFilterData;
  isFilterOpen: boolean;
  setIsFilterOpen: (val: boolean) => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams]
  );

  const [majorSelection, setMajorSelection] = useState<Major[]>([]);

  const facultyParams = params.get('faculty') || '';
  const majorParams = params.get('major') || '';
  const semesterParams = params.get('semester') || '';
  const levelParams = params.get('level') || '';
  const creditParams = params.get('credit') || '';

  const majorLabel = data.majors.find(
    (major) => major.id === majorParams
  )?.name;

  useEffect(() => {
    setMajorSelection(
      data.majors.filter((major) => major.faculty_id === facultyParams)
    );
  }, [data.majors, facultyParams]);

  useEffect(() => {
    if (!params.has('faculty')) {
      params.set('faculty', '6b25cc9c-143e-4377-b275-ab7f2043f8e5');
      params.set('major', 'f1390af0-278c-433a-8df6-bc5b6f035678');
      router.replace(`?${params.toString()}`);
    }

    if (
      !params.has('major') &&
      facultyParams === '9886a97b-d570-4c71-ac7f-3be2ce98b1aa'
    ) {
      params.set('major', '71969662-85ec-48e4-b762-bd2511a8d56f');
      router.replace(`?${params.toString()}`);
    }

    if (
      !params.has('major') &&
      facultyParams === 'dd34b43a-edde-479d-9292-24a949e14bf0'
    ) {
      params.set('major', '1d5634b4-abd2-4b32-8e49-1475b5f45a64');
      router.replace(`?${params.toString()}`);
    }

    if (
      !params.has('major') &&
      facultyParams === '6b25cc9c-143e-4377-b275-ab7f2043f8e5'
    ) {
      params.set('major', 'f1390af0-278c-433a-8df6-bc5b6f035678');
      router.replace(`?${params.toString()}`);
    }
  }, [params, facultyParams, router]);

  return (
    <>
      <div
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="
        border-[1px]
        w-full
        md:w-max
        py-1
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
          {!majorParams && !semesterParams && !levelParams && !creditParams && (
            <div
              className="
              text-sm
              hidden
              sm:block
              font-semibold
              px-6
              flex-1
              text-center
              w-max
          "
            >
              Filter Studi
            </div>
          )}
          {majorLabel && (
            <div
              className="
                text-sm
                hidden
                sm:block
                font-semibold
                px-6
                flex-1
                text-center
                w-max
            "
            >
              {majorLabel}
            </div>
          )}
          {semesterParams && (
            <div
              className="
                text-sm
                px-6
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
        facultyParams={facultyParams}
        majorSelection={majorSelection}
      />
    </>
  );
}
