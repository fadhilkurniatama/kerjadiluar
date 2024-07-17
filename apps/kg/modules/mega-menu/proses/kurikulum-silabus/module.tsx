'use client';

import { useGetAllSubject } from '@kampus-gratis/apps/kg/hooks/rencana-studi/hooks';
import { TSubject } from '@kampus-gratis/apps/kg/types/rencana-studi';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import Image from 'next/image';

export default function KurikulumSilabusModule() {
  const { data, isLoading } = useGetAllSubject(
    '',
    '',
    undefined,
    '',
    '',
    '',
    '',
    20
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-8">
      <div className="relative w-full h-[700px] md:h-[400px] bg-[url('/images/banner-pattern.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center gap-8 flex-col md:flex-row px-8">
          <Image
            src="/images/mega-menu/teacher.png"
            alt="Kampus-Gratis"
            width={250}
            height={250}
          />
          <div className="lg:max-w-xl space-y-2">
            <h1 className="text-3xl font-bold text-yellow-base">
              Kurikulum dan Silabus
            </h1>
            <div className="space-y-2">
              <div className="">
                <p className=" text-white font-semibold">
                  Jelajahi Dunia Pengetahuan Luas dengan Kurikulum dan Silabus
                  Lengkap di Kampus Gratis!
                </p>
              </div>
              <p className="text-white">
                Di Kampus Gratis, kami berkomitmen untuk menyediakan pendidikan
                berkualiatas tinggi yang dapat diakses oleh semua orang. Kami
                menawarkan berbagai pilihan mata kuliah dengan kurikulum dan
                silabus yang menarik dan relevan dengan kebutuhan masing-masing
                yang dirancang dengan cermat oleh para ahli di bidangnya.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-6 max-w-[1440px] mx-auto p-8 pt-0">
        <h2 className="text-2xl font-semibold mb-4 text-blue-base">
          Kampus Gratis menyediakan berbagai pilihan
          <span className="text-orange-base"> mata kuliah menarik, </span>
          mulai dari:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-2 relative overflow-hidden ">
          {data?.data.map((subject: TSubject, index: number) => (
            <SubjectCard key={index} {...subject} />
          ))}
          {/* <div className="bg-gradient-to-t absolute w-full h-24 bottom-0 from-white"></div> */}
        </div>
      </div>
      <div className="text-center pb-12">
        <h2 className="text-2xl font-semibold">
          Ayo jelajahi kurikulum dan silabus lengkap di Kampus Gratis!
        </h2>
        <button className="bg-blue-base text-white px-12 py-2 rounded-lg mt-4 font-semibold">
          Jelajahi
        </button>
      </div>
    </div>
  );
}

const SubjectCard = ({
  name,
  thumbnail,
}: {
  name: string;
  thumbnail: string;
}) => {
  return (
    <div className="flex gap-4 border rounded-xl p-2 h-max items-center">
      <div className="rounded-lg overflow-hidden w-24 h-20 relative flex-shrink-0">
        <Image src={thumbnail} alt={name} layout="fill" />
      </div>
      <h3 className="text-lg font-semibold line-clamp-2">{name}</h3>
    </div>
  );
};
