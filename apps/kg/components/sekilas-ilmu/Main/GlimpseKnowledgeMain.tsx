'use client';

import { FC, ReactElement, useEffect, useState } from 'react';
import { GlimpseKnowledgeCard } from './Card/GlimpseKnowledgeCard';
// import { GlimpseKnowledgeSearch } from "./Search/GlimpseKnowledgeMain";
import Link from 'next/link';
import {
  useArticleData,
  useArticleFavoriteData,
  useGetArticle,
  useGetArticleFavorite,
} from '../../../hooks/article/hook';

import Pagination from '../../general/pagination';
import {
  useSearchParams,
  useRouter,
  usePathname,
  redirect,
} from 'next/navigation';
import { AiOutlineSearch } from 'react-icons/ai';
import { useSession } from 'next-auth/react';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { ScrollTopFunction } from '../../../app/utils/scrollTopFunction';
import { useRecoilState } from 'recoil';
import { articleSlugState } from '../../../recoil/atoms/article';
import { TArticleItem } from '../../../types/articles';

export const GlimpseKnowledgeMain: FC = (): ReactElement => {
  // const { data: session, status } = useSession();
  // console.log('session', session, status);
  // const [articleSlug, setArticleSlug] = useRecoilState<string[]>(articleSlugState);
  const router = useRouter();
  const { setArticleData, getArticleData } = useArticleData();
  const [newPage, setNewPage] = useState(1);
  const [searchArticle, setSearchArticle] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const pathname = usePathname();

  // console.log(searchQuery);

  // console.log(getArticleData);

  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';

  // console.log('page di params', page);

  const {
    data: articleData,
    refetch: refetchArticle,
    isLoading: isLoadingArticle,
  } = useGetArticle(Number(page), 5, searchArticle);

  // useEffect(() => {
  //   // Clear the articleSlug before adding new values
  //   setArticleSlug([]);

  //   articleData?.data?.data?.forEach((element: TArticleItem) => {
  //     setArticleSlug((prevSlug) => [...prevSlug, element.slug]);
  //   });
  // }, [articleData]);

  // console.log(articleSlug)

  useEffect(() => {
    setArticleData(articleData as any);
  }, [articleData, setArticleData]);

  const handlePageChange = async (page: number) => {
    window.scrollTo(0, 0);
    const { data } = await refetchArticle();

    router.push(`/sekilas-ilmu?page=${page}`);
  };

  // const handleSubmit = (e: any) => {
  //   console.log("submit");
  // ;
  //   setSearchQuery(searchArticle);
  //   refetchFavorite();
  //   router.push(`/sekilas-ilmu?page=1`);
  //   e.preventDefault();
  // };

  const handleArticle = (e: any) => {
    setSearchArticle(e.target.value);
    refetchArticle();
    router.push(`/sekilas-ilmu?page=1`);
  };

  const { setArticleFavoriteData, getArticleFavoriteData } =
    useArticleFavoriteData();

  const {
    data: favoriteData,
    refetch: refetchFavorite,
    error: favoriteDataError,
    isLoading: favoriteDataisLoading,
  } = useGetArticleFavorite(Number(page), 5, searchQuery);

  useEffect(() => {
    setArticleFavoriteData(favoriteData as any);
  }, [favoriteData, setArticleFavoriteData]);

  const handlePageFavoriteChange = async (page: number) => {
    window.scrollTo(0, 0);
    const { data } = await refetchFavorite();

    router.push(`/sekilas-ilmu/favorite?page=${page}`);
  };

  const handleChangeFavorite = (e: any) => {
    setSearchQuery(e.target.value);
    refetchFavorite();
    router.push(`/sekilas-ilmu/favorite?page=1`);
  };

  ScrollTopFunction();

  if (pathname === '/sekilas-ilmu') {
    if (isLoadingArticle) {
      // Data is still loading
      return <LoadingSpinner />;
      return <LoadingSpinner />;
    }
    return (
      <main className="pb-20">
        <section className="bg-neutral-100 h-[56px] mb-10 mt-10 w-5/6 mx-auto rounded-md shadow-sm">
          <div className="flex items-center gap-4 px-4 py-4 md:px-6">
            <AiOutlineSearch className="text-xl text-neutral-400" />
            <AiOutlineSearch className="text-xl text-neutral-400" />
            <input
              type={'text'}
              className="w-full bg-neutral-100 h-full text-sm  text-neutral-700 focus:outline-none"
              placeholder="Cari Artikel"
              value={searchArticle}
              onChange={handleArticle}
            />
          </div>
        </section>
        <section className="px-6 md:px-14 2xl:px-0">
          <div className="flex gap-x-6">
            <div>
              <Link
                href={'/sekilas-ilmu'}
                className="text-[#106FA4] text-[16px] font-semibold"
                scroll={true}
              >
                Sekilas Ilmu
              </Link>

              <span className="h-[2px] w-full bg-[#106FA4] block rounded-md mt-2 mb-10 mx-auto"></span>
            </div>
            <div>
              <Link
                href={'/sekilas-ilmu/favorite'}
                className="text-[#A3A3A3] text-[16px] font-semibold"
                scroll={true}
              >
                Disimpan
              </Link>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-6 md:px-14 2xl:px-0">
          {/* <SuspenseError loadingFallback={<CardLoading />}> */}
          {getArticleData?.data?.data?.map((item: any) => (
            <GlimpseKnowledgeCard
              key={item.id}
              data={item}
              refetch={refetchArticle}
              // session={session}
              router={router}
            />
          ))}
          {/* <GlimpseKnowledgeCard /> */}
          {/* </SuspenseError> */}
        </section>
        {Number(articleData?.data?.max_page) > 0 &&
          Number(articleData?.data?.max_page) <=
            Number(articleData?.data?.max_page) && (
            <section>
              <Pagination
                onPageChange={handlePageChange}
                totalPages={Number(articleData?.data?.max_page)}
                currentPage={Number(page)}
              />
            </section>
          )}
        {Number(articleData?.data?.max_page) > 0 &&
          Number(articleData?.data?.max_page) <=
            Number(articleData?.data?.max_page) && (
            <section>
              <Pagination
                onPageChange={handlePageChange}
                totalPages={Number(articleData?.data?.max_page)}
                currentPage={Number(page)}
              />
            </section>
          )}
      </main>
    );
  } else if (pathname === '/sekilas-ilmu/favorite') {
    if (favoriteDataisLoading) {
      // Data is still loading
      return <LoadingSpinner />;
      return <LoadingSpinner />;
    }
    // console.log("favorite article", favoriteData);
    return (
      <main className="pb-20">
        <section className="bg-neutral-100 h-[56px] mb-10 mt-10 w-5/6 mx-auto rounded-md shadow-sm">
          <div className="flex items-center gap-4 px-4 py-4 md:px-6">
            <AiOutlineSearch className="text-xl text-neutral-400" />

            <input
              type={'text'}
              className="w-full text-sm h-full bg-neutral-100 text-neutral-700 focus:outline-none"
              placeholder="Cari Artikel"
              value={searchQuery}
              onChange={handleChangeFavorite}
            />
          </div>
        </section>
        <section className="px-6 md:px-14 2xl:px-0">
          <div className="flex gap-x-6">
            <div>
              <Link
                href={'/sekilas-ilmu'}
                className="text-[#A3A3A3] text-[16px] font-semibold"
              >
                Sekilas Ilmu
              </Link>
            </div>
            <div>
              <Link
                href={'/sekilas-ilmu/favorite'}
                className="text-[#106FA4] text-[16px] font-semibold"
              >
                Disimpan
              </Link>
              <span className="h-[2px] w-full bg-[#106FA4] block rounded-md mt-2 mb-10 mx-auto"></span>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-6 md:px-14 2xl:px-0">
          {/* <SuspenseError loadingFallback={<CardLoading />}> */}
          {getArticleFavoriteData?.data?.data?.map((item: any) => {
            // console.log(item.id);
            return (
              <GlimpseKnowledgeCard
                key={item.id}
                data={item}
                refetch={refetchFavorite}
              />
            );
          })}
          {/* <GlimpseKnowledgeCard /> */}
          {/* </SuspenseError> */}
        </section>
        {Number(favoriteData?.data?.max_page) > 0 &&
          Number(favoriteData?.data?.max_page) <=
            Number(favoriteData?.data?.max_page) && (
            <section>
              <Pagination
                onPageChange={handlePageFavoriteChange}
                totalPages={Number(favoriteData?.data?.max_page)}
                currentPage={Number(page)}
              />
            </section>
          )}
        {Number(favoriteData?.data?.max_page) > 0 &&
          Number(favoriteData?.data?.max_page) <=
            Number(favoriteData?.data?.max_page) && (
            <section>
              <Pagination
                onPageChange={handlePageFavoriteChange}
                totalPages={Number(favoriteData?.data?.max_page)}
                currentPage={Number(page)}
              />
            </section>
          )}
      </main>
    );
  } else {
    return redirect('/auth/login');
  }
};
