'use client';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { TSubject } from 'apps/kg/types/rencana-studi';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import {
  useGetAllSubject,
  useStudyPlanCardStatus,
} from '../../../hooks/rencana-studi/hooks';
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
  const { setStudyPlanLoading } = useStudyPlanCardStatus();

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
      deb && params.set('search', deb || '');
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
    10
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {data?.data && data.data.length > 0 && (
        <h2 className="font-semibold">
          {type == 'GROUP' ? 'Batch ' : 'Semester '}
          {smt} - {data.data.length} Mata Kuliah
        </h2>
      )}
      <div className="flex flex-col">
        <div className="flex mt-2 overflow-x-auto gap-5">
          {data &&
            data?.data
              .sort((a: TSubject, b: TSubject) =>
                a.is_available === b.is_available ? 0 : a.is_available ? -1 : 1
              )
              .map((subject: TSubject, index: number) => (
                <SubjectCard key={index} {...subject} />
              ))}
        </div>
      </div>
    </div>
  );
};
