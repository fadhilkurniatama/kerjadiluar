import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const QuotaSection: FC = () => {
  return (
    <div className="px-6 md:px-14 lg:px-16 py-10 mx-auto">
      <section className="flex flex-col h-full w-full max-w-[1440px] justify-center">
        <main className="flex flex-col-reverse md:flex-row max-w-6xl mx-auto w-full justify-between items-center rounded-md md:rounded-lg h-auto relative overflow-visible p-4">
          <div className="pt-7 md:pt-2 pb-2 md:w-1/2 w-full mx-auto justify-center">
            <h1 className="font-bold lg:font-bold text-2xl lg:text-3xl text-red-base md:py-10 pb-4 text-center">
              Kuota Terbatas! Daftar Sebelum 30 September 2025!
            </h1>
            <div className="flex gap-2 text-center font-semibold w-full flex-col lg:flex-row">
              <Link href="/" className="w-full">
                <button className="rounded-lg px-6 py-2 text-white border-2 bg-red-base hover:bg-crimson-base hover:border-[#f4899b] transition-all">
                  Daftar Sekarang Gratis!
                </button>
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
            <Image
              src="/images/kerjadiluar/landingPage/invitation/poster-2.png"
              width={400}
              height={400}
              alt="Poster JLPT"
              quality={100}
              priority
              className="w-full max-w-[380px] h-auto object-contain"
            />
          </div>
        </main>
      </section>
    </div>
  );
};

export default QuotaSection;
