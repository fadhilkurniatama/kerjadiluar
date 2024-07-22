'use client';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import EmptyState from '../../components/empty-state';
import { useGetFilter } from '../../hooks/rencana-studi/hooks';
import FilterStudyPlan from './filter/airbnb-filter';
import { SubjectSection } from './subject-section';

export const RencanaStudiModule = () => {
  const [semesterList, setSemesterList] = useState<number[]>([]);
  const [deb, setDeb] = useState('');
  const { data, isLoading } = useGetFilter();
  const router = useRouter();

  const searchParams = useSearchParams();

  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams]
  );

  const facultyParams = params.get('faculty') || '';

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
            \
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[768px] mx-auto">
              {data.data.faculties.map((faculty, i) => (
                <button
                  key={i}
                  className={`border border-blue-base rounded-full font-semibold p-2 text-blue-base hover:bg-blue-base hover:text-white transition-all duration-300 ${
                    faculty.id === facultyParams
                      ? 'bg-blue-base text-white'
                      : ''
                  }`}
                  onClick={() => {
                    params.set('faculty', faculty.id);
                    router.replace(`?${params.toString()}`);
                  }}
                >
                  {faculty.name}
                </button>
              ))}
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
