import Link from 'next/link';
import { useDashboardData } from '../../../../hooks/dashboard/hook';
import { FC, Fragment, ReactElement } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination } from 'swiper/modules';
import Image from 'next/image';

export const ArticleSection: FC = (): ReactElement => {
  const { getDashboardData } = useDashboardData();
  const articles = getDashboardData?.articles;

  function changeFormatByTime(iso: string): string {
    const date = new Date(iso);
    const month = date.toLocaleString('id-ID', { month: 'long' });
    const year = String(date.getFullYear());
    return `${month} ${year}`;
  }

  return (
    <>
      <div className=" w-full  ">
        <div className="flex flex-row items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">Sekilas Ilmu</h1>
          <Link
            className="text-sm text-primary-500 font-semibold"
            href={'/sekilas-ilmu'}
          >
            Lihat Detail
          </Link>
        </div>
        <Swiper slidesPerView={1} modules={[Pagination]}>
          {articles?.map((article, i) => (
            <SwiperSlide key={i}>
              <Link
                href={`/sekilas-ilmu/${article?.slug}`}
                key={i}
                className="flex flex-col shadow-md"
              >
                <div className="block w-full h-[200px] rounded-lg bg-neutral-100">
                  <Image
                    width={0}
                    height={0}
                    sizes="100vw"
                    src={article?.thumbnail}
                    className="w-full h-full object-cover rounded-t-lg"
                    alt="article-thumbnail"
                    style={{
                      width: '100%',
                      height: '200px',
                    }}
                  />
                </div>
                <div className="bg-white text-start w-full px-7 py-4 mb-10 rounded-lg">
                  <h1 className="font-bold text-black dark:text-yellow-500">
                    {article?.title}
                  </h1>
                  <p className="flex flex-row items-center gap-x-2 font-normal text-[12px] text-neutral-base">
                    {article?.tags?.map((tag, i) => (
                      <Fragment key={i}>
                        <span>{tag}</span>
                        {article?.tags?.length - 1 !== i && (
                          <div className="flex items-center">
                            <svg
                              width="3"
                              height="2"
                              viewBox="0 0 3 2"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle cx="1.5" cy="1" r="1" fill="#A3A3A3" />
                            </svg>
                          </div>
                        )}
                      </Fragment>
                    ))}
                  </p>
                  <p className="font-normal text-end text-[12px] text-[#A3A3A3]">
                    {changeFormatByTime(article?.created_at)}
                  </p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};
