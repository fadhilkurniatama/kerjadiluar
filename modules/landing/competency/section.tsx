import { FC } from 'react';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

const CompetencySection: FC = () => {
  return (
    <div className="px-6 md:px-14 lg:px-16 py-10 mx-auto">
      <section className="w-full max-w-[1440px]">
        <div className="mx-auto flex flex-col gap-8">
          <div className="text-center">
            <div className="relative mb-24 sm:mb-14">
              <h1 className="text-crimson-base text-3xl font-bold uppercase">
                Kompetensi Kerja Sesuai Permintaan Pasar Kerja Luar Negeri
              </h1>
              <Image
                width={100}
                height={100}
                src="/images/kerjadiluar/landingPage/competency/competency-title-wave.svg"
                alt="competency-title-wave"
                className="absolute z-5 w-full h-full object-fit"
                priority={true}
              />
            </div>
            <p className="font-bold text-gray-700 mt-2 md:text-[20px] leading-relaxed">
              Pelatihan kompetensi langsung dari industri — bantu kamu siap
              kerja & bersaing secara global!
            </p>
            <hr className="border-gray-400 w-full mx-auto my-4" />
          </div>
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-[60%] self-center">
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1 flex-shrink-0" />
                  <div className="text-gray-600 leading-relaxed">
                    <p className="font-bold mb-1">
                      Dua Bidang Unggulan: Insinyur Sipil & Supir Truk,
                      Merupakan profesi dengan permintaan tinggi di pasar kerja
                      luar negeri.
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1 flex-shrink-0" />
                  <div className="text-gray-600 leading-relaxed">
                    <p className="font-bold mb-1">
                      Pelatihan Intensif: Berbasis industri dan difokuskan untuk
                      membangun karier global di bidang konstruksi dan logistik.
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1 flex-shrink-0" />
                  <div className="text-gray-600 leading-relaxed">
                    <p className="font-bold mb-1">
                      Sertifikasi Resmi: Diberikan oleh mitra universitas dan
                      BNSP, diakui secara nasional dan siap dipakai untuk kerja
                      luar negeri.
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1 flex-shrink-0" />
                  <div className="text-gray-600 leading-relaxed">
                    <p className="font-bold mb-1">
                      Pembekalan Langsung: Praktik kerja nyata bersama tenaga
                      ahli dan sesi khusus persiapan kerja internasional.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex flex-row lg:flex-col gap-4 w-full lg:w-[40%]">
              <div className="w-full h-[200px] relative rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/images/kerjadiluar/landingPage/competency/competency-image-1.png"
                  alt="Gambar Kompetensi 1"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-full h-[200px] relative rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/images/kerjadiluar/landingPage/competency/competency-image-2.png"
                  alt="Gambar Kompetensi 1"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompetencySection;
