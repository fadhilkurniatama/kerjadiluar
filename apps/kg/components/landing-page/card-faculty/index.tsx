import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { TChoiceFacultyCardProps } from './types';

export const ChoiceFacultyCard: FC<TChoiceFacultyCardProps> = (
  props
): ReactElement => {
  const router = useRouter();
  return (
    <section
      className="flex flex-col border border-neutral-100 shadow-md w-full rounded-lg h-auto bg-white pb-4 overflow-hidden cursor-pointer hover:bg-neutral-100 transition"
      onClick={() => router.push('/rencana-studi')}
    >
      <Image
        src={props.src}
        alt={'card-landing'}
        width={0}
        height={0}
        sizes="50vw"
        priority
        className="w-auto h-[208px] object-cover"
        style={{
          width: '100%',
          height: '208px',
        }}
      />
      <div className="flex flex-col justify-between h-full  pb-0 gap-4">
        <div className="flex flex-col p-[17px]">
          <div className="">
            <h1 className="text-blue-base font-bold text-xl">{props.title}</h1>
          </div>
          <div className="flex flex-col gap-1 mt-2">
            {props.major ? (
              props.major?.map((item, key) => (
                <p key={key} className="font-medium text-sm">
                  {item}
                </p>
              ))
            ) : (
              <p className="text-neutral-500 font-medium">-</p>
            )}
          </div>
        </div>
        <div className="bg-blue-base w-full text-white font-bold text-sm p-4">
          {props.title !== 'Bisnis'
            ? 'Fakultas ini membutuhkan Komputer'
            : 'Fakultas ini cukup menggunakan HP'}
        </div>
      </div>
    </section>
  );
};
