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
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const newQuery = new URLSearchParams(query);

  const onFilter = (id: number) => {
    setActiveIndex(id);
    newQuery.set('filter', ITEMS[id - 1].label.toLocaleLowerCase());
    router.push(`${pathName}?${newQuery.toString()}`);
  };

  const { data } = useGetFilter;

  const ITEMS = useMemo(
    () => [
      {
        id: 1,
        label: 'Development',
        icon: <FaCode size={15} />,
      },
      {
        id: 2,
        label: 'Komunikasi',
        icon: <IoChatboxEllipses size={15} />,
      },
      {
        id: 3,
        label: 'Design',
        icon: <HiPencil size={15} />,
      },
      {
        id: 4,
        label: 'Management',
        icon: <BsBarChartFill />,
      },
      {
        id: 5,
        label: 'Bisnis',
        icon: <HiBriefcase size={16} />,
      },
      {
        id: 6,
        label: 'Digital Marketing',
        icon: <HiPresentationChartLine size={15} />,
      },
    ],
    []
  );

  useEffect(() => {
    const category = query.get('filter');
    if (category) {
      const index = ITEMS.findIndex(
        (item) => item.label.toLowerCase() === category
      );
      setActiveIndex(index + 1);
    }
  }, [query, router, pathName, ITEMS]);

  return (
    <div className="bg-white p-5 flex flex-col gap-5 rounded-lg shadow-md">
      <h1 className="text-gray-500 font-semibold">Filter</h1>
      <p className="text-sm font-medium">Kategori</p>
      <section className="flex flex-wrap gap-2">
        {ITEMS.map((item) => (
          <Button
            key={item.id}
            type="button"
            // variant={activeIndex === item.id ? 'default' : 'outline'}
            className={`flex px-2 py-3 gap-2 items-center leading-none rounded-md ${
              activeIndex === item.id
                ? 'bg-blue-500 text-white'
                : 'border border-gray-500 text-gray-500'
            }
           ${activeIndex !== item.id && 'border-gray-500 text-gray-500'} `}
            onClick={() => onFilter(item.id)}
          >
            {item.icon}
            {item.label}
          </Button>
        ))}
      </section>
      <section className="w-full flex gap-2">
        <Button
          type="button"
          className="w-full flex px-2 py-3 gap-2 items-center outline-none border border-gray-500 text-gray-500 rounded-md justify-center hover:bg-gray-200"
          onClick={() => {
            setActiveIndex(null);
            newQuery.delete('filter');
            router.push(`${pathName}?${newQuery.toString()}`);
          }}
        >
          Hapus
        </Button>
        <Button
          type="button"
          className={` w-full flex px-2 py-3 gap-2 items-center outline-none rounded-md justify-center bg-gray-200 text-black hover:bg-gray-200/70
            ${
              activeIndex !== null &&
              'bg-primary-300 text-white hover:bg-primary-300/70'
            }`}
        >
          Terapkan
        </Button>
      </section>
    </div>
  );
};

export default Filter;
