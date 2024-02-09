'use client';
import { Button } from '@kampus-gratis/components/atoms';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';
import { FaFilter } from 'react-icons/fa6';
import Filter from './filter';
import { SubjectSection } from './subject-section';

export const RencanaStudiModule = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [semesterList, setSemesterList] = useState<number[]>([]);
  const [deb, setDeb] = useState('');

  const searchParams = useSearchParams();

  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams]
  );

  const semester = params.get('semester') || '';

  useEffect(() => {
    semester
      ? setSemesterList([parseInt(semester)])
      : setSemesterList([1, 2, 3, 4, 5, 6, 7]);
  }, [semester]);

  return (
    <div className="py-2 px-4 md:px-14 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="!max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row w-full min-h-screen gap-5">
          <div className="basis-full md:basis-1/4 shrink-0">
            <Button
              type="button"
              className="shadow-md p-3 rounded-md md:sr-only"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <FaFilter size={20} className="text-gray-400" />
            </Button>
            <div
              className={`w-full ${filterOpen ? 'block' : 'hidden md:block'}`}
            >
              <Filter />
            </div>
          </div>

          <div className="flex flex-col gap-5 w-full overflow-scroll">
            <section className="bg-white h-max rounded-lg  flex flex-col gap-1 px-8 py-4 md:p-8">
              <h1 className="text-[30px] font-semibold">Pilih Studimu</h1>
              <p className="text-lg text-gray-500 font-normal">
                Pilihlah Rencana Studimu
              </p>
            </section>
            <section className="bg-white h-full p-8 rounded-lg">
              <div className="w-full flex gap-4 items-center">
                <section className="w-full">
                  <div className="relative text-gray-500">
                    <input
                      type="text"
                      placeholder="Search"
                      className="pl-10 border border-gray-300 bg-gray-50 text-black w-full outline-none py-2 px-4 rounded-md"
                      value={deb}
                      onChange={(e) => setDeb(e.target.value)}
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <AiOutlineSearch size={20} />
                    </div>
                  </div>
                </section>
              </div>
              <div className="flex flex-col gap-12 mt-8">
                {semesterList.map((smt, i) => (
                  <SubjectSection key={i} deb={deb} smt={smt} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
