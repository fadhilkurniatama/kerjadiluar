import { FC, Fragment, ReactElement, useEffect } from 'react';
import { CardList } from 'apps/kg/components/card-list';
import { SearchBar } from 'apps/kg/components/searchbar';
import { useAcaraKampus, useGetEvent } from 'apps/kg/hooks/acarakampus/hooks';
import { StaticImageData } from 'next/image';
import Pagination from 'apps/kg/components/general/pagination';
import { useRouter, useSearchParams } from 'next/navigation';
import { TEventItem } from 'apps/kg/types/acarakampus';
import { AcaraKampusSideBar } from 'apps/kg/components/acarakampus/sidebar';

export const EventList: FC = (): ReactElement => {
  const { getAcaraKampus, setAcaraKampus } = useAcaraKampus();

  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const { data, refetch } = useGetEvent(page);
  console.log(data);

  const router = useRouter();

  useEffect(() => {
    setAcaraKampus(data);
  }, [data, setAcaraKampus]);

  const eventListData = data?.data?.events;

  const handlePageChange = async (page: number) => {
    window.scrollTo(0, 0);
    const data = await refetch;
    router.push(`/acara-kampus?page=${page}`);
  };
  return (
    <Fragment>
      <div className="flex flex-col gap-4 md:flex-row lg:gap-0 lg:flex-row">
        <div className="flex justify-center md:justify-start lg:justify-start lg:basis-1/3">
          <AcaraKampusSideBar active="EventList" />
        </div>
        <div className="w-full lg:basis-2/3">
          <SearchBar />
          <div className="grid w-full grid-flow-row gap-4 lg:gap-16 lg:grid-cols-2">
            {eventListData
              ?.map((item: TEventItem, index: number) => (
                <CardList
                  key={index}
                  slug={item.id}
                  title={item.name}
                  image={item.thumbnail as unknown as StaticImageData}
                  price={'GRATIS'}
                  day={item.date_start}
                  date={item.date_start}
                />
              ))
              .slice(0, 10)}
          </div>
          <Pagination
            currentPage={Number(page)}
            totalPages={Number(getAcaraKampus?.data?.max_page)}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </Fragment>
  );
};
