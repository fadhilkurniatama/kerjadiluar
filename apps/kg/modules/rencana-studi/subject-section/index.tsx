'use client';
import { TSubject } from 'apps/kg/types/rencana-studi';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useGetAllSubject } from '../../../hooks/rencana-studi/hooks';
import { SubjectCard } from './subject-card';

interface SubjectSectionProps {
  deb: string;
  smt: number;
  type: string;
}

export const SubjectSection = ({ deb, smt, type }: SubjectSectionProps) => {
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const { replace } = useRouter();

  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams]
  );

  const faculty_id = params.get('faculty') || '';
  const major_id = params.get('major') || '';
  const semester = params.get('semester') || '';
  const credit = params.get('credit') || '';
  const level = params.get('level') || '';
  const search = params.get('search') || '';

  useEffect(() => {
    const setSearch = setTimeout(() => {
      deb ? params.set('search', deb || '') : params.delete('search');
      replace(`${pathName}?${params.toString()}`);
    }, 1000);

    return () => clearTimeout(setSearch);
  }, [deb]);

  const { data, isLoading } = useGetAllSubject(
    faculty_id,
    major_id,
    semester || smt,
    credit,
    level,
    search,
    type,
    100
  );

  if (isLoading) {
    return (
      <div>
        <Skeleton height={22} width={180} className="!rounded-xl" />
        <Skeleton
          height={250}
          count={3}
          containerClassName="flex mt-2 overflow-x-auto gap-2 w-full"
          className="!rounded-xl"
        />
      </div>
    );
  }

  return (
    <>
      {data.data.length > 0 && (
        <div>
          <div>
            {data.data.length > 0 && (
              <h2 className="font-semibold">
                {type == 'GROUP' ? 'Batch ' : 'Semester '}
                {smt} - {data.meta.total_data} Mata Kuliah
              </h2>
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex mt-2 overflow-x-auto gap-5">
              {data?.data ? (
                data?.data
                  .sort((a: TSubject, b: TSubject) =>
                    a.is_available === b.is_available
                      ? 0
                      : a.is_available
                      ? -1
                      : 1
                  )
                  .map((subject: TSubject, index: number) => (
                    <SubjectCard key={index} {...subject} />
                  ))
              ) : (
                <p className="text-neutral-500 font-medium text-[14px]">
                  Tidak ada data
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
