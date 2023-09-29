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
export const GlimpseKnowledgeMain: FC = (): ReactElement => {
  const { data: session, status } = useSession();
  // console.log('session', session, status);

  const router = useRouter();
  const { setArticleData, getArticleData } = useArticleData();
  const [newPage, setNewPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const pathname = usePathname();

  // console.log(searchQuery);

  // console.log(getArticleData);

  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';

  // console.log('page di params', page);

  const { data: articleData, refetch: refetchArticle } = useGetArticle(
    Number(page),
    5,
    searchQuery
  );

  useEffect(() => {
    setArticleData(articleData as any);
  }, [articleData, setArticleData]);

  const handlePageChange = async (page: number) => {
    window.scrollTo(0, 0);
    const { data } = await refetchArticle();

    router.push(`/sekilas-ilmu?page=${page}`);
  };

  const handleChange = (e: any) => {
    setSearchQuery(e.target.value);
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

  if (pathname === '/sekilas-ilmu') {
    return (
      <main className="px-8 pb-20 md:px-14 lg:px-16">
        <section className="bg-neutral-100 h-[56px] mb-10 mt-10 w-full rounded-md shadow-sm">
          <div className="flex items-center gap-4 px-4 py-4 md:px-6">
            <AiOutlineSearch className="text-xl text-neutral-400" />
            <input
              type={'text'}
              className="w-full text-sm bg-neutral-100 text-neutral-700 focus:outline-none"
              placeholder="Cari Mata Kuliah"
              value={searchQuery}
              onChange={handleChange}
            />
          </div>
        </section>
        <section>
          <section>
            <div className="flex gap-x-4">
              <div>
                <Link href={'/sekilas-ilmu'}>Sekilas Ilmu</Link>

                <span className="h-[4px] w-10 bg-[#0B568D] block rounded-md mt-2 mb-10 tex-center"></span>
              </div>
              <div>
                <Link href={'/sekilas-ilmu/favorite'}>Disimpan</Link>
              </div>
            </div>
          </section>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* <SuspenseError loadingFallback={<CardLoading />}> */}
          {getArticleData?.data?.data?.map((item: any) => (
            <GlimpseKnowledgeCard
              key={item.id}
              data={item}
              refetch={refetchArticle}
              session={session}
              router={router}
            />
          ))}
          {/* <GlimpseKnowledgeCard /> */}
          {/* </SuspenseError> */}
        </section>
        {Number(articleData?.data?.max_page) > 0 && (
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
  } else if (pathname === '/sekilas-ilmu/favorite' && session) {
    if (!session || favoriteDataError || !favoriteData) {
      return router.push('/auth/login') as any;
    }

    // console.log(session);

    if (favoriteDataisLoading) {
      // Data is still loading
      return <div>Loading...</div>;
    }
    // console.log("favorite article", favoriteData);
    return (
      <main className="px-8 pb-20 md:px-14 lg:px-16">
        <section className="bg-neutral-100 h-[56px] mb-10 mt-10 w-full rounded-md shadow-sm">
          <div className="flex items-center gap-4 px-4 py-4 md:px-6">
            <AiOutlineSearch className="text-xl text-neutral-400" />
            <input
              type={'text'}
              className="w-full text-sm bg-neutral-100 text-neutral-700 focus:outline-none"
              placeholder="Cari Mata Kuliah"
              value={searchQuery}
              onChange={handleChangeFavorite}
            />
          </div>
        </section>
        <section>
          <section>
            <div className="flex gap-x-4">
              <div>
                <Link href={'/sekilas-ilmu'}>Sekilas Ilmu</Link>
              </div>
              <div>
                <Link href={'/sekilas-ilmu/favorite'}>Disimpan</Link>
                <span className="h-[4px] w-10 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
              </div>
            </div>
          </section>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
        <section>
          <Pagination
            onPageChange={handlePageFavoriteChange}
            totalPages={Number(favoriteData?.data?.max_page)}
            currentPage={Number(page)}
          />
        </section>
      </main>
    );
  } else {
    return redirect('/auth/login');
  }
};
