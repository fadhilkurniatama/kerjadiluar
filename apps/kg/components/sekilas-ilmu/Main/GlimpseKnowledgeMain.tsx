'use client';

<<<<<<< HEAD
import { FC, ReactElement, useEffect, useState } from "react";
import { GlimpseKnowledgeCard } from "./Card/GlimpseKnowledgeCard";
import { GlimpseKnowledgeSearch } from "./Search/GlimpseKnowledgeMain";
import Link from "next/link";
import { useArticleData, useGetArticle } from "../../../hooks/article/hook";
import { all } from "axios";
import { TArticleItem, TArticleResponse } from "apps/kg/types/articles";
import Pagination from "../../general/pagination";
import { useSearchParams, useRouter } from "next/navigation";

export const GlimpseKnowledgeMain: FC = (): ReactElement => {
  const router = useRouter()
  const {setArticleData, getArticleData} = useArticleData();

  // console.log(getArticleData);
  

  const searchParams = useSearchParams()
  const page = searchParams.get('page') || 1;
  // const [page, setPage] = useState(Number(_page))

  // const [articles, setArticles] = useState<TArticleResponse>();

  const { data, refetch } = useGetArticle(Number(page), 5);

  useEffect(() => {
    setArticleData(data as any)
  }, [data, setArticleData])
  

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
    window.scrollTo(0, 0)
    const {data} = await refetch()
    
    router.push(`/sekilas-ilmu?page=${page}`)
  }

=======
import { FC, ReactElement } from 'react';
import { GlimpseKnowledgeCard } from './Card/GlimpseKnowledgeCard';
import { GlimpseKnowledgeSearch } from './Search/GlimpseKnowledgeMain';
import Link from 'next/link';
import { useGetArticle } from '../../../hooks/article/hook';

export const GlimpseKnowledgeMain: FC = (): ReactElement => {
  const { data } = useGetArticle();

  const allArticleData = data?.data;

  // console.log(allArticleData);
>>>>>>> f9e3cff5381d56b952750974f13d94b7dc152a42

  return (
    <main className="px-8 pb-20 md:px-14 lg:px-16">
      <section className="bg-neutral-100 h-[56px] mb-10 mt-10 w-full rounded-md shadow-sm">
        <GlimpseKnowledgeSearch />
      </section>
      <section>
        <section>
          <div className="flex gap-x-4 text-center">
            <div>
              <Link href={'/sekilas-ilmu'}>Sekilas Ilmu</Link>
              <span className="h-[4px] w-28 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
            </div>
            <div>
              <Link href={'/sekilas-ilmu/favorite'}>Disimpan</Link>
              <span className="h-[4px] w-24 bg-[#0B568D] block rounded-md mt-2 mb-10"></span>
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
        currentPage={Number(page)}/>
        </section>
    </main>
  );
};
