import { AcaraKampusSideBar } from '../../../components/acarakampus/sidebar';
import { CardHistory } from '../../../components/acarakampus/sidebar/card-history';
import { SearchBar } from '../../../components/searchbar';
import { useGetEventHistory } from '../../../hooks/acarakampus/riwayat/hooks';
import { TEventItem } from '../../../types/acarakampus';
import { StaticImageData } from 'next/image';
import { FC, Fragment, ReactElement } from 'react';
import ImageEventList from '../../../assets/icons/ic-img-eventlist.svg';
// import { Pagination } from 'swiper/modules';
// import { useRouter } from 'next/navigation';

export const EventHistory: FC = (): ReactElement => {
  const { data } = useGetEventHistory();
  // const router = useRouter();

  const eventListData = data?.data;
  // console.log(eventListData);

  // const handlePageChange = async (page: number) => {
  //   window.scrollTo(0, 0);
  //   router.push(`/acara-kampus?page=${page}`);
  // };
  return (
    <Fragment>
      <div className="flex flex-col gap-4 lg:gap-0 lg:flex-row  mx-auto max-w-[1440px] ">
        <div className="flex justify-center lg:justify-start lg:basis-1/3">
          <AcaraKampusSideBar active="EventHistory" />
        </div>
        <div className="w-full lg:basis-2/3">
          <SearchBar />
          <div className="grid w-full grid-flow-row gap-4 lg:gap-8 ">
            {eventListData
              ?.map((item: TEventItem, index: number) => (
                <CardHistory
                  key={index}
                  title={item.name}
                  titleStyle={'text-[16px]'}
                  src={ImageEventList as unknown as StaticImageData}
                  hasImage={true}
                  imgwidth={100}
                  imgheight={100}
                  imgStyle={'h-full w-full rounded'}
                  className="rounded"
                  status="SELESAI"
                />
              ))
              .slice(0, 4)}
          </div>
          {/* <Pagination
            currentPage={Number(page)}
            totalPages={Number(getAcaraKampus?.data?.max_page)}
            onPageChange={handlePageChange}
          /> */}
        </div>
      </div>
    </Fragment>
  );
};
