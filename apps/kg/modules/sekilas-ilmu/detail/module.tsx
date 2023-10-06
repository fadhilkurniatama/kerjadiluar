'use client';

import { FC, Fragment, ReactElement } from 'react';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { RelatedGlimpseKnowledgeCard } from '../../../components/sekilas-ilmu/Detail/RelatedGlimpseKnowledgeCard';
import Image from 'next/image';
import {
  useGetArticleDetail,
  useGetArticleRelated,
} from '../../../hooks/article/hook';
import { title } from 'process';
import {
  TDetailArticleData,
  TDetailArticleResponse,
} from '../../../types/articlesDetail';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { ScrollTopFunction } from '../../../app/utils/scrollTopFunction';
import { useRecoilValue } from 'recoil';
import { articleSlugState } from '../../../recoil/atoms/article';
import { redirect } from 'next/navigation';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorArticle } from './error';

// import { useSession } from "next-auth/react";

export const DetailSekilasIlmuModule: FC<any> = ({ slug }): ReactElement => {
  const articleSlug = useRecoilValue(articleSlugState);

  // if (!articleSlug.includes(slug)) {
  //   redirect("/sekilas-ilmu");
  // }

  // if (articleSlug[0] !== slug) {
  //   redirect("/sekilas-ilmu");
  // }

  // const { data: session, status } = useSession();

  // console.log(session, status);

  const _slug = slug;

  const { data, isLoading } = useGetArticleDetail(slug);

  // console.log(data);

  const detail = data?.data;

  // console.log(detail?.id);

  const relatedArticleData = useGetArticleRelated(detail?.id as string, 10);
  const relatedArticles = relatedArticleData?.data as any;

  // console.log(relatedArticles);

  // console.log(relatedArticles);

  const GlimpseKnowledgeBreadcumbs = [
    {
      name: 'Home',
      link: '/',
    },
    { name: 'Sekilas Ilmu', link: '/sekilas-ilmu' },
    {
      name: 'Detail',
      link: `/sekilas-ilmu/${_slug}`,
    },
  ];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const filterDate = detail?.created_at.slice(0, 10);
  const dateStr = filterDate?.replace(/-/g, '/');
  console.log(dateStr);

  if (!detail) {
    return <LoadingSpinner />;
  }

  const formattedDate = format(
    new Date(dateStr as string),
    'EEEE, dd MMMM yyyy',
    { locale: id }
  );

  // const Day = new Date(formattedDate as string);
  // const newDay = new Intl.DateTimeFormat('id', {
  //   dateStyle: 'full',
  // }).format(Day);

  // console.log(formattedDate);
  const content = `${detail?.content}`;
  return (
    <Fragment>
      <ErrorBoundary fallback={<ErrorArticle />}>
        <section className="min-h-[100vh] bg-neutral-50/60 mt-3 ">
          <div className="">
            <BreadCrumb items={GlimpseKnowledgeBreadcumbs} />
          </div>
          <div className="px-4 md:px-12 lg:px-14 lg:gap-x-24">
            <div className="max-w-[1440px] mx-auto">
              <main className="grid grid-cols-3 gap-x-8">
                <section className="col-span-3 lg:col-span-2">
                  <h1 className="font-bold text-xl md:text-3xl">
                    {detail?.title}
                  </h1>
                  <p
                    className={`text[12px] text-center bg-[#E5E5E5] font-semibold px-3 my-4 md:my-0 md:mt-4 w-[100px] rounded-md`}
                  >
                    #
                    {detail?.tags.map((tag) => {
                      return tag;
                    })}
                  </p>
                  <div>
                    <div className="block md:flex justify-between md:py-6">
                      <p>
                        {detail?.author.full_name} - {formattedDate}
                      </p>
                      <div className="flex justify-end item-center py-4 md:py-0">
                        <div className="flex gap-1 pr-4 md:pr-6">
                          <Image
                            src={'/icons/share.svg'}
                            width={20}
                            height={20}
                            alt="Detail Article Icon"
                          />
                          <p className="font-semibold text-blue-base">Share</p>
                        </div>
                        <div className="flex gap-1">
                          <Image
                            src={'/icons/flag-report.svg'}
                            width={20}
                            height={20}
                            alt="Detail Article Icon"
                          />
                          <p className="font-semibold text-red-base">
                            Laporkan
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="w-full rounded-lg flex justify-center">
                      <Image
                        src={detail?.thumbnail as string}
                        width={600}
                        height={400}
                        alt="Detail Article Image"
                        className="object-fill"
                      />
                    </div>
                    <p
                      className="py-4 md:text-lg"
                      dangerouslySetInnerHTML={{ __html: content }}
                    ></p>
                  </div>
                </section>
                <section className="col-span-3 lg:col-span-1 mt-6">
                  <h1 className="font-bold">Lainnya dari Sekilas Ilmu</h1>
                  <span className="h-[4px] w-24 bg-blue-base block rounded-md mb-2"></span>
                  <div className="h-[400px] overflow-auto scrollbar-thin scrollbar-thumb-blue-base scrollbar-thumb-rounded-lg">
                    {relatedArticles?.map((article: any) => {
                      return (
                        <Fragment key={article.id}>
                          <RelatedGlimpseKnowledgeCard data={...article} />
                        </Fragment>
                      );
                    })}
                  </div>
                </section>
              </main>
            </div>
          </div>
        </section>
      </ErrorBoundary>
    </Fragment>
  );
};
