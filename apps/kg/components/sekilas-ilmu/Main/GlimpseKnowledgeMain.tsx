'use client';

import { FC, ReactElement, useEffect, useState } from 'react';
import { GlimpseKnowledgeCard } from './Card/GlimpseKnowledgeCard';
// import { GlimpseKnowledgeSearch } from "./Search/GlimpseKnowledgeMain";
import Link from 'next/link';
<<<<<<< HEAD
import { useArticleData, useGetArticle, useGetArticleFavorite } from '../../../hooks/article/hook';
import { all } from 'axios';
import { TArticleItem, TArticleResponse } from 'apps/kg/types/articles';
import Pagination from '../../general/pagination';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { AiOutlineSearch } from 'react-icons/ai';
import { authOptions } from 'apps/kg/app/api/auth/[...nextauth]/options';
import { useSession } from 'next-auth/react';

export const GlimpseKnowledgeMain: FC = (): ReactElement => {
  const { data: session, status } = useSession();
  console.log('session', session, status);

=======
import { useArticleData, useGetArticle } from '../../../hooks/article/hook';
import { all } from 'axios';

import Pagination from '../../general/pagination';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { AiOutlineSearch } from 'react-icons/ai';

export const GlimpseKnowledgeMain: FC = (): ReactElement => {
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b
  const router = useRouter();
  const { setArticleData, getArticleData } = useArticleData();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const pathname = usePathname();

<<<<<<< HEAD
=======
  console.log(pathname);

>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b
  console.log(searchQuery);

  // console.log(getArticleData);

  const searchParams = useSearchParams();
  const page = searchParams.get('page') || 1;
  // const [page, setPage] = useState(Number(_page))

  // const [articles, setArticles] = useState<TArticleResponse>("");

<<<<<<< HEAD
  const { data: articleData, refetch: refetchArticle } = useGetArticle(Number(page), 5, searchQuery);



  useEffect(() => {
    setArticleData(articleData as any);
  }, [articleData, setArticleData]);
=======
  const { data, refetch } = useGetArticle(Number(page), 5, searchQuery);

  useEffect(() => {
    setArticleData(data as any);
  }, [data, setArticleData]);
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b

  //   useEffect(() => {
  //     if(data) {
  //       console.log('articles', data);

  //       setArticles(data as any);
  //     }
  //   }, [data])
  // console.log(data);

  // useEffect(() => {
  //   if (data) {
  //     setArticleData(data);
  //   }
  // }, [data, setArticleData]);

  // const handlePageChange =  (pageparams: number) => {
  //   window.scrollTo(0, 0)
  //   setPage(Number(pageparams))
  //   console.log('page', pageparams);
  //   refetch()
  //   console.log( 'data', data);

  //   router.push(`/sekilas-ilmu?page=${pageparams}`)
  // }

  const handlePageChange = async (page: number) => {
    window.scrollTo(0, 0);
<<<<<<< HEAD
    const { data } = await refetchArticle();
=======
    const { data } = await refetch();
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b

    router.push(`/sekilas-ilmu?page=${page}`);
  };

  const handleChange = (e: any) => {
    setSearchQuery(e.target.value);
<<<<<<< HEAD
    refetchArticle();
    router.push(`/sekilas-ilmu?page=1`);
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
              <div className="text-center">
                <Link href={'/sekilas-ilmu'}>Sekilas Ilmu</Link>
             
                  <span className="h-[4px] w-28 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
               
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
            <GlimpseKnowledgeCard key={item.id} data={item} />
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
    const { data: favoriteData, refetch: refetchFavorite } = useGetArticleFavorite();
    console.log("favorite article", favoriteData);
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
              </div>
              <div>
                <Link href={'/sekilas-ilmu/favorite'}>Disimpan</Link>
                  <span className="h-[4px] w-28 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
               
              </div>
            </div>
          </section>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* <SuspenseError loadingFallback={<CardLoading />}> */}
          {favoriteData?.data?.map((item: any) => (
            <GlimpseKnowledgeCard key={item.id} data={item} />
          ))}
          {/* <GlimpseKnowledgeCard /> */}
          {/* </SuspenseError> */}
        </section>
        {/* <section>
          <Pagination
            onPageChange={handlePageChange}
            totalPages={Number(articleData?.data?.max_page)}
            currentPage={Number(page)}
          />
        </section> */}
      </main>
    );
  } else {
    return <></>;
  }
=======
    refetch();
    router.push(`/sekilas-ilmu?page=1`);
  };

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
          <div className="flex gap-x-4 text-center">
            <div>
              <Link href={'/sekilas-ilmu'}>Sekilas Ilmu</Link>
              {pathname === '/sekilas-ilmu' && (
                <span className="h-[4px] w-28 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
              )}
            </div>
            <div>
              <Link href={'/sekilas-ilmu/favorite'}>Disimpan</Link>
              {pathname === '/sekilas-ilmu/favorite' && (
                <span className="h-[4px] w-28 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
              )}
            </div>
          </div>
        </section>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* <SuspenseError loadingFallback={<CardLoading />}> */}
        {getArticleData?.data?.data?.map((item: any) => (
          <GlimpseKnowledgeCard key={item.id} data={item} />
        ))}
        {/* <GlimpseKnowledgeCard /> */}
        {/* </SuspenseError> */}
      </section>
      <section>
        <Pagination
          onPageChange={handlePageChange}
          totalPages={Number(data?.data?.max_page)}
          currentPage={Number(page)}
        />
      </section>
    </main>
  );
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b
};
