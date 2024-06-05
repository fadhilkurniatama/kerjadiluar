'use client';

import { Button } from '@kampus-gratis/components/atoms';
import { useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FC, ReactElement } from 'react';
import {
  useFavoriteArticle,
  useFavoriteArticleDelete,
} from '../../../../hooks/article/hook';
import { TArticleItem } from '../../../../types/articles';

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
  // const [articleSlug, setArticleSlug] = useRecoilState<string[]>(articleSlugState);
  // console.log('session', session, status);

  const router = useRouter();

  const queryClient = useQueryClient();
  const pathname = usePathname();

  // Options for formatting

  const filterDate = data?.created_at?.slice(0, 10);

  const Day = new Date(filterDate as string);
  const newDay = new Intl.DateTimeFormat('id', {
    dateStyle: 'full',
  }).format(Day);
  // console.log(formattedDate);
  // console.log(data);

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
    <Link href={`/sekilas-ilmu/${data?.slug}`}>
      <section className="flex flex-col border border-neutral-300 w-full rounded-lg min-h-[350px] h-full hover:bg-neutral-50/80 bg-white justify-between cursor-pointer">
        <div className="w-full h-full">
          <div className="w-full relative">
            <Image
              src={data?.thumbnail}
              alt={'image-article'}
              width={0}
              height={0}
              sizes="50vw"
              loading={'eager'}
              priority={true}
              style={{
                height: '208px',
                width: '100%',
              }}
              className="w-full rounded-t-md object-cover"
            />
          </div>
          <div className="flex flex-col py-4 px-4">
            <div className="flex flex-wrap gap-y-3 justify-between w-full items-center">
              <div className="flex space-x-2 ">
                {data?.tags?.slice(0, 1).map((item) => (
                  <p
                    key={item as any}
                    className="text-[12px] bg-[#E3FBDA] font-semibold px-3 py-0.5 rounded-md "
                  >
                    {item.toString().charAt(0).toUpperCase() +
                      item.toString().slice(1).toLowerCase()}
                  </p>
                ))}
              </div>
              <p className="text-[12px] text-neutral-500">{newDay}</p>
            </div>
            <div>
              <h1 className="text-black font-bold text-[18px] overflow-hidden mt-2">
                {data.title.length > 50
                  ? data.title.substring(0, 50) + '...'
                  : data.title}
              </h1>
            </div>
          </div>
        </div>
        <div className="flex justify-between px-4 pt-4 pb-6">
          <p className="flex text-[12px] text-neutral-500 justify-end items-end">
            {data?.views} views
          </p>
          {/* {pathname === '/sekilas-ilmu/favorite' && (
          <Button
            type="button"
            className="bg-[#D3E8F4] p-2 rounded-md"
            onClick={handleDelete}
          >
            {' '}
            <Image
              src="/icons/article-saved.svg"
              alt={'icon-favorite'}
              width={30}
              height={30}
              loading={'lazy'}
              priority={false}
              className="w-auto h-auto"
            />
          </Button>
        )} */}
          {data?.is_favorite === true && (
            <Button
              type="button"
              className="bg-[#D3E8F4] p-2 rounded-md"
              onClick={handleDelete}
            >
              {' '}
              <Image
                src="/icons/article-saved.svg"
                alt={'icon-favorite'}
                width={30}
                height={30}
                loading={'lazy'}
                priority={false}
                className="w-auto h-auto"
              />
            </Button>
          )}
          {data?.is_favorite === false && (
            <Button
              type="button"
              className="bg-gray-100 p-2 rounded-md"
              onClick={handleSave}
            >
              {' '}
              <Image
                src="/icons/article-unsave.svg"
                alt={'icon-favorite'}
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
    </Link>
  );
};