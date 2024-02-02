'use client';
import { Button } from '@kampus-gratis/components/atoms';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DependencyList, useCallback, useEffect, useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';
import { FaFilter } from 'react-icons/fa6';
import { ComponentSemester } from './component-rencana-studi/component';
import Filter from './filter';

export function useDebounce(
  effect: VoidFunction,
  dependencies: DependencyList,
  delay: number
): void {
  const callback = useCallback(effect, dependencies);

  useEffect(() => {
    const timeout = setTimeout(callback, delay);
    return () => clearTimeout(timeout);
  }, [callback, delay]);
}

export const RencanaStudiModule = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const query = useSearchParams();
  const newQuery = new URLSearchParams(query);

  const facultyId = searchParams.get('faculty') || '';
  const majorId = searchParams.get('major') || '';
  const semester: string = searchParams.get('semester') || '';
  const credit = searchParams.get('credit') || '';
  const level = searchParams.get('level') || '';

  const [filterOpen, setFilterOpen] = useState(false);

  let valueSemester: number | string = '';
  if (semester && !isNaN(parseInt(semester))) {
    valueSemester = parseInt(semester);
  } else {
    valueSemester = '';
  }

  const [option, setOption] = useState({
    faculty_id: facultyId,
    major_id: majorId,
    semester: valueSemester,
    credit: level,
    level: credit,
    search: '',
  });

  const [deb, setDeb] = useState('');

  useDebounce(
    () => {
      setOption((prev) => ({ ...prev, search: deb }));
      newQuery.set('search', deb || '');
      router.push(`${pathName}?${newQuery.toString()}`);
    },
    [deb],
    1000
  );

  useEffect(() => {
    if (facultyId || majorId || semester || credit || level !== '') {
      setOption((prev) => ({
        ...prev,
        faculty_id: facultyId,
        major_id: majorId,
        semester: valueSemester,
        credit: credit,
        level: level,
        search: deb,
        page: '1',
      }));
    } else {
      setOption((prev) => ({
        ...prev,
        faculty_id: '',
        major_id: '',
        semester: '',
        credit: '',
        level: '',
        page: '1',
      }));
    }
  }, [majorId, semester, credit, level]);

  return (
    <div className="py-2 px-2 md:px-14 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row w-full min-h-screen gap-5">
          <div className="basis-full md:basis-1/3 ">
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

          <div className="w-full flex flex-col gap-5">
            <section className="bg-white h-max rounded-lg  flex flex-col gap-1 px-8 py-0 md:p-8">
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
              <ComponentSemester
                faculty_id={option.faculty_id}
                major_id={option.major_id}
                level={option.level}
                search={option.search}
                credit={option.credit}
                semester={option.semester}
              />
            </section>
            <section></section>
          </div>
        </div>
      </div>
    </div>
  );
};
