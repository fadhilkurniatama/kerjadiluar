import { AcaraKampusSideBar } from 'apps/kg/components/acarakampus/sidebar';
import { CardList } from 'apps/kg/components/card-list';
import { SearchBar } from 'apps/kg/components/searchbar';
import { useGetEventHistory } from 'apps/kg/hooks/acarakampus/riwayat/hooks';
import { TEventItem } from 'apps/kg/types/acarakampus';
import { StaticImageData } from 'next/image';
import { FC, Fragment, ReactElement } from 'react';

export const EventHistory: FC = (): ReactElement => {
  const { data } = useGetEventHistory();

  const eventListData = data?.data;
  console.log(eventListData);

  return (
    <Fragment>
      <div className="flex flex-col gap-4 lg:gap-0 lg:flex-row">
        <div className="flex justify-center lg:justify-start lg:basis-1/3">
          <AcaraKampusSideBar active="EventHistory" />
        </div>
        <div className="w-full lg:basis-2/3">
          <SearchBar />
          <div className="grid w-full grid-flow-row gap-4 lg:gap-8 ">
            {eventListData
              ?.map((item: TEventItem, index: number) => (
                <CardList
                  key={index}
                  slug={item.id}
                  title={item.name}
                  image={item.thumbnail as unknown as StaticImageData}
                  status={item.event_studentEvent[0].status}
                  day={item.date_start}
                  date={item.date_start}
                />
              ))
              .slice(0, 4)}
          </div>
          {/* <Pagination /> */}
        </div>
      </div>
    </Fragment>
  );
};
