'use client';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { BiSearch } from 'react-icons/bi';
import EmptyState from '../../components/empty-state';
import { useGetFilter } from '../../hooks/rencana-studi/hooks';
import FilterStudyPlan from './filter';
import { SubjectSection } from './subject-section';

export const RencanaStudiModule = () => {
  const [semesterList, setSemesterList] = useState<number[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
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
    <div className="py-2 px-4 md:px-14 lg:px-16 bg-[#f8edeb] min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="!max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-5 w-full overflow-scroll scrollbar-hide">
          <section className="bg-white h-full p-8 rounded-lg">
            <div className="flex flex-col gap-2 items-center">
              <p className="text-4xl text-center font-bold text-blue-base">
                Buat Rencana Studi-mu di
                <span className="text-orange-base"> Kampus Gratis</span>
              </p>
            </div>
            <p className="text-lg font-medium mt-6 text-center mb-4">
              Pilih Fakultas dan Program Studi sesuai keinginanmu
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.data.faculties.map((faculty, i) => (
                <button
                  key={i}
                  className={`border border-green-600 rounded-lg font-semibold py-3 p-2 text-green-600 hover:bg-green-600 hover:text-white transition-all duration-300 ${
                    faculty.id === facultyParams
                      ? 'bg-green-600 text-white'
                      : ''
                  }`}
                  onClick={() => {
                    setIsFilterOpen(true);
                    params.set('faculty', faculty.id);
                    params.has('major') && params.delete('major');
                    params.has('semester') && params.delete('semester');
                    params.has('level') && params.delete('level');
                    params.has('credit') && params.delete('credit');
                    params.has('search') && params.delete('search');
                    setDeb('');
                    router.push(`?${params.toString()}`);
                  }}
                >
                  {faculty.name}
                </button>
              ))}
            </div>
            <div className="flex gap-4 mt-4 mx-auto">
              <label htmlFor="email" className="relative w-full">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Cari Mata Kuliah"
                  className="border h-full w-full py-2 pl-4 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-base focus:border-transparent rounded-full"
                  value={deb}
                  onChange={(e) => setDeb(e.target.value)}
                />
                <BiSearch
                  className="p-2
                    bg-blue-base
                    rounded-full
                    text-white pointer-events-none w-8 h-8 absolute top-1/2 transform -translate-y-1/2 right-2"
                />
              </label>
              <FilterStudyPlan
                data={data.data}
                isFilterOpen={isFilterOpen}
                setIsFilterOpen={setIsFilterOpen}
              />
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
