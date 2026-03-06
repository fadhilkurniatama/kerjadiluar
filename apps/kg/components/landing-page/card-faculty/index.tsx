import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { TChoiceFacultyCardProps } from './types';
import Link from 'next/link';
import { AlarmClock } from 'lucide-react';

export const ChoiceFacultyCard: FC<TChoiceFacultyCardProps> = (
  props
): ReactElement => {
  const router = useRouter();

  const majorsOpen = [
    'Jepang',
    'Kimia',
    'Fisika',
    'Ekonomi',
    'Geografi',
    'Sosiologi',
  ];

  return (
    <section
      className="flex flex-col border border-neutral-100 shadow-md w-full h-full rounded-lg bg-white pb-4 overflow-hidden hover:bg-neutral-100 transition"
      // onClick={() => router.push('/rencana-studi')}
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

      {/* Konten */}
      <div className="flex flex-col p-[17px] gap-4">
        <div>
          <h1 className="text-red-base font-extrabold text-xl flex gap-2 items-center">
            <props.icon className="w-6 h-6" />
            {props.title}
          </h1>
          {props.subtitle && (
            <p className="text-sm text-neutral-600 font-semibold mt-1">
              {props.subtitle}
            </p>
          )}
        </div>

        {/* Deskripsi */}
        {props.description && (
          <p className="text-sm text-neutral-700 leading-relaxed">
            {props.description}
          </p>
        )}

        {/* Keunggulan */}
        {props.highlights && (
          <>
            <span className="font-semibold text-sm">📌 Keunggulan Program</span>
            <ul className="list-disc list-inside space-y-2 text-sm text-neutral-700 mb-4">
              {props.highlights.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </>
        )}

        {/* Target Peserta */}
        {props.target && (
          <div className="text-sm mt-2 ">
            <span className="font-semibold ">🎯 Target Peserta</span>
            <p className="text-neutral-700 mt-2">{props.target}</p>
          </div>
        )}

        <div className="flex flex-col items-center justify-center mt-4">
          {/* Teks ikon jam di atas tombol */}
          <p className="inline-flex items-center text-sm font-semibold text-red-base">
            <AlarmClock className="w-4 h-4 mr-2" />
            Persiapan JLPT-mu dari sekarang!
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 mt-4 justify-center items-center text-center">
            {props.ctaLabel1 && (
              <Link
                href="" // Daftar Sekarang
                className="bg-red-base text-white text-sm font-semibold py-2 px-4 rounded-lg hover:bg-crimson-base transition-all text-center"
              >
                {props.ctaLabel1}
              </Link>
            )}
            {props.ctaLabel2 && (
              <Link
                href="" // Konsultasi Gratis
                className="text-red-base border border-red-base text-sm font-semibold py-2 px-4 rounded-lg hover:bg-crimson-base hover:text-white text-center transition-all"
              >
                {props.ctaLabel2}
              </Link>
            )}
          </div>
        </div>

        {/* <div className="flex flex-col sm:flex-row gap-2 mt-4">
          {props.ctaLabel1 && (
            <button className="bg-red-base text-white text-sm font-semibold py-2 px-4 rounded-lg">
              {props.ctaLabel1}
            </button>
          )}
          {props.ctaLabel2 && (
            <button className="text-red-base border border-red-base text-sm font-semibold py-2 px-4 rounded-lg">
              {props.ctaLabel2}
            </button>
          )}
        </div> */}
      </div>

      {/* <div className="flex flex-col justify-between h-full pb-0 gap-4">
        <div className="flex flex-col p-[17px]">
          <div className="">
            <h1 className="text-blue-base font-extrabold text-xl flex gap-2 items-center">
              <props.icon className="w-6 h-6" />
              {props.title}
            </h1>
          </div>
          <ol className="list-decimal ml-6 mt-2 font-semibold">
            {props.major ? (
              props.major?.map((item, key) => (
                <li key={key} className="mb-4">
                  <div className="flex justify-between items-center gap-4">
                    <p className="text-sm">{item}</p>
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
                </li>
              ))
            ) : (
              <p className="text-neutral-500 font-medium">-</p>
            )}
          </ol>
        </div>
        {props.title !== 'Ilmu Pengetahuan Alam (IPA)' ? (
          <div className="bg-blue-100 text-blue-base w-full font-bold text-sm p-4">
            Fakultas ini membutuhkan Komputer
          </div>
        ) : (
          <div className="bg-green-100 text-green-700 w-full font-bold text-sm p-4">
            Fakultas ini cukup menggunakan HP
          </div>
        )}
      </div> */}
    </section>
  );
};
