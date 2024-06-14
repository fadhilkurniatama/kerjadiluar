import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { TChoiceFacultyCardProps } from './types';

export const ChoiceFacultyCard: FC<TChoiceFacultyCardProps> = (
  props
): ReactElement => {
  return (
    <section className="flex flex-col border border-neutral-100 shadow-md w-full rounded-lg h-auto bg-white pb-4 my-5 overflow-hidden">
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
      <div className="flex flex-col p-[17px]">
        <div className="flex flex-col gap-y-6">
          <h1 className="text-black font-bold text-[20px]">{props.title}</h1>
        </div>
        <div className="flex flex-col gap-1 mt-2">
          {props.major ? (
            props.major?.map((item, key) => (
              <p key={key} className="text-neutral-500 font-medium text-[14px]">
                {item}
              </p>
            ))
          ) : (
            <p className="text-neutral-500 font-medium text-[14px]">-</p>
          )}
        </div>
      </div>
    </section>
  );
};
