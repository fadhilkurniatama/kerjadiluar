'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  useGetAllSubject,
  useGetFilter,
} from '../../hooks/rencana-studi/hooks';
import { SubjectSection } from './subject-section';
import FilterStudyPlan from './filter';
import { useRouter } from 'next/router';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import EmptyState from '../../components/empty-state';

export const RencanaStudiModule = () => {
  const [semesterList, setSemesterList] = useState<number[]>([]);
  const [deb, setDeb] = useState('');
  const { data, isLoading } = useGetFilter();

  const searchParams = useSearchParams();

  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams],
  );

  const semester = params.get('semester') || '';

  useEffect(() => {
    semester
      ? setSemesterList([parseInt(semester)])
      : setSemesterList([1, 2, 3, 4, 5, 6, 7]);
  }, [semester]);

  if (isLoading) return <LoadingSpinner />;

  if (!data) return <EmptyState text="Data tidak ditemukan" />;

  return (
    <div className="py-2 px-4 md:px-14 lg:px-16 bg-[#FAFAFA] min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="!max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-5 w-full overflow-scroll scrollbar-hide">
          <section className="bg-blue-base text-white h-max rounded-lg  flex flex-col gap-1 px-8 py-4 md:p-8 text-center">
            <h1 className="text-[30px] font-semibold">Pilih Studimu</h1>
            <p className="text-lg text-white font-normal">
              Pilihlah Rencana Studimu
            </p>
          </section>
          <section className="bg-white h-full p-8 rounded-lg">
            <div className="max-w-max mx-auto">
              <FilterStudyPlan data={data.data} />
            </div>
            <div className="mt-8 space-y-6">
              {semesterList &&
                semesterList.map((smt, i) => (
                  <SubjectSection
                    key={i}
                    deb={deb}
                    smt={smt}
                    type="INDIVIDUAL"
                  />
                ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
