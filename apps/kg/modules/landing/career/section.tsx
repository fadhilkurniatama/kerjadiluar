'use client';

import { ChoiceCareerCard } from '@kampus-gratis/apps/kg/components/landing-page/card-career';
import { ContentCardCareers } from './constant';
import Link from 'next/link';

const CareerSection = () => {
  return (
    <section className="px-6 md:px-14 lg:px-16 py-12 bg-[url('/images/kerjadiluar/landingPage/career/career-background.png')] bg-cover bg-center bg-no-repeat">
      <div className="text-center mb-6 space-y-4">
        <h1 className="text-3xl text-white font-bold uppercase">
          Lowongan Kerja di Jepang & Korea
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1000px] mx-auto">
        {ContentCardCareers.map((card, key) => (
          <ChoiceCareerCard key={key} {...card} />
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <div className="w-full max-w-md">
          <Link
            href="/lowongan-diluar"
            className="block text-center text-white bg-red-base py-3 px-8 text-lg rounded-lg font-semibold hover:opacity-90 transition-all"
          >
            Lihat selengkapnya
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CareerSection;
