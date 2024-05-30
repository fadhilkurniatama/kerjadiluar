import { Button } from '@kampus-gratis/components/atoms';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useGetFilter } from '../../../hooks/rencana-studi/hooks';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { getColorByCategoryAndValue } from '@kampus-gratis/apps/kg/utils/constantStudyPlan';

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

  const updateParams = (key: string, value: string | null) => {
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterClear = () => {
    setFilter({
      faculty_id: null,
      major_id: null,
      semester: null,
      credit: null,
      level: null,
    });
    ['faculty', 'major', 'semester', 'credit', 'level'].forEach((key) =>
      params.delete(key)
    );
    replace(`${pathName}?${params.toString()}`);
  };

  const onFilterChange = (key: string, value: string | number | null) => {
    setFilter((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    updateParams('faculty', filter.faculty_id);
    updateParams('major', filter.major_id);
    updateParams('semester', filter.semester?.toString() || null);
    updateParams('credit', filter.credit?.toString() || null);
    updateParams('level', filter.level?.toString() || null);
  }, [filter]);

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-5 flex flex-col gap-3 ">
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
                      ? getColorByCategoryAndValue('faculty', item.name)
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }`}
                  onClick={() => onFilterChange('faculty_id', item.id)}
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
                      ? getColorByCategoryAndValue('major', item.name)
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }`}
                  onClick={() => onFilterChange('major_id', item.id)}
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
                      ? getColorByCategoryAndValue('semester', item)
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }`}
                  onClick={() => onFilterChange('semester', item)}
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
                      ? getColorByCategoryAndValue('credit', item)
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }`}
                  onClick={() => onFilterChange('credit', item)}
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
                      ? getColorByCategoryAndValue('level', item)
                      : 'border border-gray-500 text-gray-500 hover:bg-gray-200'
                  }`}
                  onClick={() => onFilterChange('level', item)}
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
            onClick={onFilterClear}
          >
            Hapus
          </Button>
        </section>
      </div>
    </div>
  );
};

export default Filter;
