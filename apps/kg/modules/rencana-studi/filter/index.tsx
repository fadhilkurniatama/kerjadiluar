import { Button } from '@kampus-gratis/components/atoms';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useGetFilter } from '../../../hooks/rencana-studi/hooks';

const Filter = () => {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathName = usePathname();
  const params = useMemo(
    () => new URLSearchParams(searchParams),
    [searchParams]
  );

  const [filter, setFilter] = React.useState({
    faculty_id: null as string | null,
    major_id: null as string | null,
    semester: null as number | null,
    credit: null as number | null,
    level: null as number | null,
  });

  const { data, isLoading } = useGetFilter();

  const onFilterClear = () => {
    setFilter((prev) => ({
      ...prev,
      faculty_id: null,
      major_id: null,
      semester: null,
      credit: null,
      level: null,
    }));
    params.delete('faculty');
    params.delete('major');
    params.delete('semester');
    params.delete('credit');
    params.delete('level');

    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterFaculties = (facultyId: string) => {
    setFilter((prev) => ({ ...prev, faculty_id: facultyId }));
    params.set('faculty', filter.faculty_id || '');
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterMajors = (majorId: string) => {
    setFilter((prev) => ({ ...prev, major_id: majorId }));
    params.set('major', filter.major_id || '');
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterSemesters = (semester: number) => {
    setFilter((prev) => ({ ...prev, semester: semester }));
    params.set('semester', filter.semester?.toString() || '');
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterCredits = (credit: number) => {
    setFilter((prev) => ({ ...prev, credit: credit }));
    params.set('credit', filter.credit?.toString() || '');
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterLevels = (level: number) => {
    setFilter((prev) => ({ ...prev, level: level }));
    params.set('level', filter.level?.toString() || '');
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterApply = () => {
    filter.faculty_id && params.set('faculty', filter.faculty_id || '');
    filter.major_id && params.set('major', filter.major_id || '');
    filter.semester &&
      params.set('semester', filter.semester?.toString() || '');
    filter.credit && params.set('credit', filter.credit?.toString() || '');
    filter.level && params.set('level', filter.level?.toString() || '');
    replace(`${pathName}?${params.toString()}`);
  };

  useEffect(() => {
    onFilterApply();
  }, [filter, pathName, params, replace]);

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-5 flex flex-col gap-3 ">
        <h1 className="text-gray-500 font-semibold">Filter</h1>

        <div className="border-b border-gray-200 pb-5">
          <p className="text-sm font-medium mb-3">Fakultas</p>
          <section className="flex flex-wrap gap-2">
            {isLoading ? (
              <Skeleton height={22} width={180} className="!rounded-xl" />
            ) : (
              data?.data?.faculties.map((item) => (
                <Button
                  key={item.id}
                  type="button"
                  className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md ${
                    filter.faculty_id === item.id
                      ? 'bg-blue-500 text-white'
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }
            ${
              filter.faculty_id !== item.id && 'border-gray-500 text-gray-500'
            } `}
                  onClick={() => onFilterFaculties(item.id)}
                >
                  {item.name}
                </Button>
              ))
            )}
          </section>
        </div>

        <div className="border-b border-gray-200 pb-5">
          <p className="text-sm font-medium mb-3">Program Studi</p>
          <section className="flex flex-wrap gap-2">
            {isLoading ? (
              <Skeleton height={22} width={180} className="!rounded-xl" />
            ) : (
              data?.data?.majors.map((item) => (
                <Button
                  key={item.id}
                  type="button"
                  className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md ${
                    filter.major_id === item.id
                      ? 'bg-blue-500 text-white'
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }
           ${filter.major_id !== item.id && 'border-gray-500 text-gray-500'} `}
                  onClick={() => onFilterMajors(item.id)}
                >
                  {item.name}
                </Button>
              ))
            )}
          </section>
        </div>

        <div className="border-b border-gray-200 pb-5">
          <p className="text-sm font-medium mb-3">Semester</p>
          <section className="flex flex-wrap gap-2">
            {isLoading ? (
              <Skeleton height={22} width={180} className="!rounded-xl" />
            ) : (
              data?.data?.semesters.map((item) => (
                <Button
                  key={item}
                  type="button"
                  className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md ${
                    filter.semester === item
                      ? 'bg-blue-500 text-white'
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }
           ${filter.semester !== item && 'border-gray-500 text-gray-500'} `}
                  onClick={() => onFilterSemesters(item)}
                >
                  Semester {item}
                </Button>
              ))
            )}
          </section>
        </div>

        <div className="border-b border-gray-200 pb-5">
          <p className="text-sm font-medium mb-3">SKS</p>
          <section className="flex flex-wrap gap-2">
            {isLoading ? (
              <Skeleton height={22} width={180} className="!rounded-xl" />
            ) : (
              data?.data?.credits.map((item) => (
                <Button
                  key={item}
                  type="button"
                  className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md ${
                    filter.credit === item
                      ? 'bg-blue-500 text-white'
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }
           ${filter.credit !== item && 'border-gray-500 text-gray-500'} `}
                  onClick={() => onFilterCredits(item)}
                >
                  {item} SKS
                </Button>
              ))
            )}
          </section>
        </div>

        <div className="border-b border-gray-200 pb-5">
          <p className="text-sm font-medium mb-3">Tingkatan</p>
          <section className="flex flex-wrap gap-2">
            {isLoading ? (
              <Skeleton height={22} width={180} className="!rounded-xl" />
            ) : (
              data?.data?.levels.map((item) => (
                <Button
                  key={item}
                  type="button"
                  className={`flex px-2 py-3 gap-2 text-sm items-center leading-none rounded-md ${
                    filter.level === item
                      ? 'bg-blue-500 text-white'
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }
           ${filter.level !== item && 'border-gray-500 text-gray-500'} `}
                  onClick={() => onFilterLevels(item)}
                >
                  Tingkatan {item}
                </Button>
              ))
            )}
          </section>
        </div>

        <section className="w-full flex gap-2">
          <Button
            type="button"
            className="w-full flex px-2 py-3 gap-2 items-center outline-none border border-gray-300 text-gray-500 rounded-md justify-center hover:bg-gray-200"
            onClick={() => {
              onFilterClear();
            }}
          >
            Hapus
          </Button>
        </section>
      </div>
    </div>
  );
};

export default Filter;
