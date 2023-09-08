'use client';

import { Button } from '@kampus-gratis/components/atoms';
import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactElement, use, useEffect, useState } from 'react';
import { TArticleItem } from '../../../../types/articles';
import {
  useFavoriteArticle,
  useFavoriteArticleDelete,
} from '../../../../hooks/article/hook';
import { usePathname } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface GlimpseKnowledgeCardProps {
  data: TArticleItem;
  refetch?: () => void;
  session?: any;
  router?: any;
}

export const GlimpseKnowledgeCard: FC<GlimpseKnowledgeCardProps> = ({
  data,
  refetch,
}): ReactElement => {
  const { data: session, status } = useSession();
  console.log('session', session, status);

  const router = useRouter();

  const queryClient = useQueryClient();
  const [favoriteId, setFavoriteId] = useState<string>('');
  const date = new Date(data.created_at);
  const pathname = usePathname();

  // Options for formatting

  const formattedDate = date.toLocaleString('en-ID');
  // console.log(formattedDate);
  console.log(data);

  const { mutate: mutateFavoritePost } = useFavoriteArticle();
  const { mutate: mutateFavoriteDelete } = useFavoriteArticleDelete();
  

  const handleSave = async () => {
    if (!session) {
      return router.push('/auth/login');
    }
    mutateFavoritePost(
      {
        article_id: data.id,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(['article-get']);
        },
      }
    );
  };

  const handleDelete = async () => {
    mutateFavoriteDelete(
      {
        article_id: data.id,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(['article-get-favorite']);
          queryClient.invalidateQueries(['article-get']);
        },
      }
    );
  };

  return (
    <section className="flex flex-col border border-neutral-300 w-auto rounded-lg h-[450px] bg-white justify-between">
      <Link href={`/sekilas-ilmu/${data.slug}`}>
        <div className="flex flex-col border-neutral-300 w-auto rounded-lg h-auto bg-white justify-between">
          <Image
            src={data.thumbnail}
            alt={'card-landing'}
            width={282}
            height={208}
            loading={'eager'}
            priority={true}
            className="w-auto h-auto p-4"
          />
          <div className="flex flex-col p-[10px] px-4">
            <div className="flex flex-col justify-between gap-y-6">
              <div className="flex justify-between w-full ">
                <p
                  className={`text[12px] bg-[#E3FBDA] font-semibold px-3  w-auto rounded-md`}
                >
                  #
                  {data.tags.map((tag) => {
                    return tag;
                  })}
                </p>
                <p className="flex text-[12px] text-neutral-500 justify-center items-center">
                  {formattedDate}
                </p>
              </div>
              <div>
                <h1 className="text-black font-bold text-[18px] overflow-hidden">
                  {data.title}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </Link>
      <div className="flex justify-between px-4 pt-4 pb-6">
        <p className="flex text-[12px] text-neutral-500 justify-end items-end">
          {data.views} views
        </p>
        {pathname === '/sekilas-ilmu/favorite' && (
          <Button
            type="button"
            className="bg-[#D3E8F4] p-2 rounded-md"
            onClick={handleDelete}
          >
            {' '}
            <Image
              src="/icons/article-saved.svg"
              alt={'card-landing'}
              width={30}
              height={30}
              loading={'lazy'}
              priority={false}
              className="w-auto h-auto"
            />
          </Button>
        )}
        {data.is_favorite === true && (
          <Button
            type="button"
            className="bg-[#D3E8F4] p-2 rounded-md"
            onClick={handleDelete}
          >
            {' '}
            <Image
              src="/icons/article-saved.svg"
              alt={'card-landing'}
              width={30}
              height={30}
              loading={'lazy'}
              priority={false}
              className="w-auto h-auto"
            />
          </Button>
        )}
        {data.is_favorite === false && (
          <Button
            type="button"
            className="bg-gray-100 p-2 rounded-md"
            onClick={handleSave}
          >
            {' '}
            <Image
              src="/icons/article-unsave.svg"
              alt={'card-landing'}
              width={30}
              height={30}
              loading={'lazy'}
              priority={false}
              className="w-auto h-auto"
            />
          </Button>
        )}
      </div>
    </section>
  );
};
