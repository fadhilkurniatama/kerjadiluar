import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { TChoiceFacultyCardProps } from './types';

export const ChoiceFacultyCard: FC<TChoiceFacultyCardProps> = (
  props
): ReactElement => {
  const router = useRouter();

  const majorsOpen = [
    'Pembiayaan dan Optimalisasi Bisnis',
    'Desain Digital',
    'Teknologi BlockChain, AI & Data Science',
  ];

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
      <div className="flex flex-col justify-between h-full pb-0 gap-4">
        <div className="flex flex-col p-[17px]">
          <div className="">
            <h1 className="text-blue-base font-extrabold text-xl flex gap-2 items-center">
              <props.icon className="w-6 h-6" />
              Fakultas {props.title}
            </h1>
          </div>
          <div className="flex flex-col gap-1 mt-2 space-y-2">
            {props.major ? (
              props.major?.map((item, key) => (
                <div
                  key={key}
                  className="flex justify-between items-center align-mid gap-2"
                >
                  <p className="font-semibold text-sm">
                    <span className="font-sans">{key + 1}. </span>
                    {item}
                  </p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-semibold flex-shrink-0 ${
                      majorsOpen.includes(item)
                        ? 'bg-green-100 text-dark border text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {majorsOpen.includes(item) ? 'Dibuka' : 'September 2025'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-neutral-500 font-medium">-</p>
            )}
          </div>
        </div>
        {props.title !== 'Bisnis' ? (
          <div className="bg-blue-100 text-blue-base w-full font-bold text-sm p-4">
            Fakultas ini membutuhkan Komputer
          </div>
        ) : (
          <div className="bg-green-100 text-green-700 w-full font-bold text-sm p-4">
            Fakultas ini cukup menggunakan HP
          </div>
        )}
      </div>
    </section>
  );
};
