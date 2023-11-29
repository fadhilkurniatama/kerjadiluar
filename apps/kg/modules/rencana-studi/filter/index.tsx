import { Button } from '@kampus-gratis/components/atoms';
import { useGetFilter } from '../../../hooks/rencana-studi/hooks';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo } from 'react';
import { BsBarChartFill } from 'react-icons/bs';
import { FaCode } from 'react-icons/fa6';
import { HiBriefcase } from 'react-icons/hi';
import { HiPresentationChartLine } from 'react-icons/hi';
import { HiPencil } from 'react-icons/hi2';
import { IoChatboxEllipses } from 'react-icons/io5';

const Filter = () => {
  const query = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const [activeIndex, setActiveIndex] = React.useState<string | null>(null);
  const newQuery = new URLSearchParams(query);

  const { data } = useGetFilter();

  const onFilter = (id: string) => {
    setActiveIndex(id);
    if (data?.data?.majors) {
      const selectedMajor = data.data.majors.find((major) => major.id === id);
      if (selectedMajor) {
        newQuery.set('filter', selectedMajor.id.toLowerCase());
        router.push(`${pathName}?${newQuery.toString()}`);
      } else {
        // If id is empty, clear the filter
        newQuery.set('filter', '');
        router.push(`${pathName}?${newQuery.toString()}`);
      }
    }
  };

  useEffect(() => {
    const category = query.get('filter');
    if (category && data?.data?.majors) {
      const index = data.data.majors.findIndex(
        (item) => item.id.toLowerCase() === category
      );
      if (index !== -1) {
        setActiveIndex(data.data.majors[index].id);
      }
    }
  }, [query, router, pathName, data?.data?.majors]);

  return (
    <div className="bg-white p-5 flex flex-col gap-5 rounded-lg shadow-md">
      <h1 className="text-gray-500 font-semibold">Filter</h1>
      <p className="text-sm font-medium">Kategori Fakultas</p>
      <section className="flex flex-wrap gap-2">
        {data?.data?.majors.map((item) => (
          <Button
            key={item.id}
            type="button"
            className={`flex px-2 py-3 gap-2 items-center leading-none rounded-md ${
              activeIndex === item.id
                ? 'bg-blue-500 text-white'
                : 'border border-gray-500 text-gray-500'
            }
           ${activeIndex !== item.id && 'border-gray-500 text-gray-500'} `}
            onClick={() => onFilter(item.id)}
          >
            {item.name}
          </Button>
        ))}
      </section>
      <section className="w-full flex gap-2">
        <Button
          type="button"
          className="w-full flex px-2 py-3 gap-2 items-center outline-none border border-gray-300 text-gray-500 rounded-md justify-center hover:bg-gray-200"
          onClick={() => {
            setActiveIndex(null);
            onFilter('');
          }}
        >
          Hapus
        </Button>
        {/* <Button
          type="button"
          className={` w-full flex px-2 py-3 gap-2 items-center outline-none rounded-md justify-center bg-gray-200 text-black hover:bg-gray-200/70
            ${
              activeIndex !== null &&
              'bg-primary-300 text-white hover:bg-primary-300/70'
            }`}
        >
          Terapkan
        </Button> */}
      </section>
    </div>
  );
};

export default Filter;
