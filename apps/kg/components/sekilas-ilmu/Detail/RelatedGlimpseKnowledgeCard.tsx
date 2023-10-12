// import { TDetailArticleData } from "apps/kg/types/articlesDetail";
import Image from 'next/image';
import Link from 'next/link';
import { FC, ReactElement } from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';

export const RelatedGlimpseKnowledgeCard: FC<any> = ({
  data,
}): ReactElement => {
  console.log(data);

  const filterDate = data?.created_at.slice(0, 10);
  const dateStr = filterDate?.replace(/-/g, '/');

  // console.log(dateStr);

  if (!data) {
    return <LoadingSpinner />;
  }

  const formattedDate = format(
    new Date(dateStr as string),
    'EEEE, dd MMMM yyyy',
    { locale: id }
  );

  return (
    <Link href={`/sekilas-ilmu/${data.slug}`}>
      <section className="py-2">
        <section className="flex items-center gap-2">
          <Image
            width={20}
            height={20}
            sizes="30vw"
            src={data?.thumbnail}
            alt="Related Image Article"
            className="flex-shrink-0 w-20 h-20 bg-blue-200 rounded-md object-cover"
          />
          <main>
            <h1 className="pr-10 mb-2 text-sm font-bold">{data?.title}</h1>
            <section className="flex items-center gap-2 flex-wrap">
              <div className="px-2 py-1 text-xs font-bold rounded-md shadow-sm w-fit bg-slate-200">
                {data?.tags?.slice(0, 1).map((item: any) => (
                  <p
                    key={item as any}
                    className="text-[12px] text-neutral-800 bg-secondary-blue-100 font-semibold px-1 rounded-md"
                  >
                    #{' '}
                    {item.toString().length > 15
                      ? item.toString().substring(0, 15) + '...'
                      : item.toString()}
                  </p>
                ))}
              </div>{' '}
              <span>|</span>{' '}
              <h1 className="text-xs text-neutral-600">{formattedDate}</h1>
            </section>
          </main>
        </section>
      </section>
    </Link>
  );
};
