'use client';

import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useGetAllSubject } from 'apps/kg/hooks/rencana-studi/hooks';
import { TSubject } from 'apps/kg/types/rencana-studi';
import Link from 'next/link';
import CardBootcamp from './bootcamp-card';
import BootcampTab from './bootcamp-tab';

export default function BootcampModule() {
  const { data, isLoading } = useGetAllSubject(
    '',
    '',
    undefined,
    '',
    '',
    '',
    'GROUP',
    100
  );

  const sortedData = data?.data.sort((a: TSubject, b: TSubject) => {
    const isAOverdue = new Date(a.start_at) < new Date();
    const isBOverdue = new Date(b.start_at) < new Date();

    if (isAOverdue !== isBOverdue) {
      return isAOverdue ? 1 : -1;
    }

    if (a.is_taken !== b.is_taken) {
      return a.is_taken ? -1 : 1;
    }

    if (a.is_available !== b.is_available) {
      return a.is_available ? -1 : 1;
    }

    if (a.total_session !== b.total_session) {
      if (a.total_session === 0) return 1;
      if (b.total_session === 0) return -1;
    }

    return new Date(a.start_at).getTime() - new Date(b.start_at).getTime();
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <section className="py-1 bg-[#FAFAFA] px-6 md:px-14 lg:px-16">
      <main className="max-w-[1440px] mx-auto py-4 bg-white rounded-lg px-2 md:px-6 mb-10 pb-10">
        <div className="my-10">
          <h1 className="text-5xl font-bold text-blue-base text-center">
            Program Bootcamp
          </h1>
          <div className="w-full md:w-2/3 my-6 text-center mx-auto">
            <h2 className="font-bold text-2xl text-black">
              Selamat datang di Kampus Gratis!
            </h2>
            <p className="text-lg text-gray-500 mt-1">
              Dengan bangga mempersembahkan bootcamp unggulan kami yang
              dirancang khusus untuk membantu mengembangkan keterampilan dan
              pengetahuan Anda, dalam berbagai bidang. Bootcamp kami, menawarkan
              pelatihan intensif dengan para mentor yang ahli dan berpengalaman
              dalam beragam industri, Mempersiapkan diri Anda untuk sukses di
              dunia kerja yang kompetitif.
            </p>
          </div>
          <div className="flex items-center flex-col md:flex-row md:w-1/2 gap-2 mx-auto justify-center">
            <Link
              href="https://wa.me/6281216095555?text=Haloooo%20M-Knows%2C%20Saya%20Ingin%20Bertanya%20Mengenai%20Bootcamp!"
              target="_blank"
            >
              <Button
                className="w-full text-[#7f5539] bg-[#ddb892] rounded-lg font-semibold px-6 py-2.5"
                type="button"
              >
                Informasi Lanjut
              </Button>
            </Link>
            <Link href="#bootcamp">
              <Button
                className="w-full bg-blue-base text-white rounded-lg font-semibold px-6 py-2.5"
                type="button"
              >
                Daftar Sekarang
              </Button>
            </Link>
          </div>
        </div>
        <div className="" id="bootcamp">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-blue-base text-center mt-16">
              Daftar Bootcamp
            </h2>
            <p className="text-lg text-gray-500 text-center mt-2">
              Temukan bootcamp yang sesuai dengan minat dan kebutuhan Anda.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sortedData ? (
              sortedData.map((subject: TSubject, index: number) => (
                <CardBootcamp key={index} {...subject} />
              ))
            ) : (
              <div className="flex justify-center items-center w-full h-[300px]">
                <p className="text-neutral-500 font-medium text-[14px]">
                  Tidak Ada Bootcamp
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </section>
  );
}
