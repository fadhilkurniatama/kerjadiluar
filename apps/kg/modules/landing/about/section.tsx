import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

const AboutSection: FC = () => {
  return (
    <section className="relative px-6 md:px-14 lg:px-16">
      <Image
        width={400}
        height={400}
        src="/images/kerjadiluar/landingPage/aboutUs/Wave1.svg"
        alt="about-background"
        className="absolute z-5 left-0 top-0 w-full h-full object-fit"
        priority={true}
      />
      <div className="w-full max-w-[1440px] mx-auto flex flex-col relative justify-center lg:mt-6 bg-cover bg-center container py-12 space-y-24 z-10">
        {/* Baris 1 - Tentang Kami (gambar di kanan) */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:gap-x-12 gap-y-10">
          {/* Teks di kiri */}
          <div className="w-full lg:w-1/2 py-15 lg:py-5">
            <h1 className="text-4xl font-bold text-center lg:text-left">
              Tentang <span className="text-red-base">Kami</span>
            </h1>
            <p className="pt-6 text-justify font-medium">
              Di dukung oleh kampusgratis.id, M-Knows.id & Nivandria.id,
              kerjadiluar.id mencoba merubah landscape penyaluran tenaga kerja
              terdidik (skilled workers) Indonesia ke luar negeri, khususnya
              Jepang, Korea, Asean, Eropa & Arab. Grup perusahaan kami telah
              berdiri dari 20 tahun, karena nya telah teruji.
            </p>
          </div>

          {/* Gambar di kanan */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <Image
              src="/images/kerjadiluar/landingPage/aboutUs/aboutUs.png"
              alt="Tentang Kami"
              width={400}
              height={300}
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-24 relative z-10">
        {/* Baris 2 - Misi Kami (gambar di kiri) */}
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start lg:gap-x-12 gap-y-10">
          {/* Gambar di kiri */}
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <Image
              width={400}
              height={300}
              src="/images/kerjadiluar/landingPage/aboutUs/misi.png"
              alt="Misi"
            />
          </div>

          {/* Teks di kanan */}
          <div className="w-full lg:w-1/2 py-5 lg:py-5 ">
            <h1 className="text-4xl font-bold text-center lg:text-left">
              Misi{' '}
              <span className="text-red-base 2xl:text-red-400 transition-all">
                Kami
              </span>
            </h1>
            <p className="pt-6 text-justify font-medium">
              Memberikan akses & menyiapkan tenaga kerja terdidik untuk kerja
              diluar negeri secara aman, nyaman, legal, dan terjamin.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
