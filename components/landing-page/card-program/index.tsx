import Image from 'next/image';
import { FC, ReactElement } from 'react';
import { TChoiceTrainingCardProps } from './types';

export const ChoiceTrainingCard: FC<TChoiceTrainingCardProps> = (
  props
): ReactElement => {
  return (
    <div className="flex flex-col border border-neutral-200 rounded-lg my-5 bg-white h-auto transition-all hover:translate-y-[-20px]">
      <div className="flex flex-col border border-neutral-200 bg-white rounded-lg relative z-10 h-full">
        <Image
          src={props.src}
          alt={'card-landing'}
          width={0}
          height={0}
          priority={false}
          className="w-full max-h-[250px] object-cover transform transition-all hover:brightness-110"
        />
        <div className="flex flex-col gap-2 p-4 h-full">
          <h1 className="text-black font-bold text-[14px] md:text-[20px] text-center xl:text-start mb-2">
            {props.title}
          </h1>
          <hr className="border-t border-neutral-700 mb-2" />
          {props.description.map((item, index) => (
            <p
              key={index}
              className="text-[14px] text-black leading-normal text-justify"
            >
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
