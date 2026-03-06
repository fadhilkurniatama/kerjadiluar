import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
// import VideoPanduanModal from './video-modal';

const HeroSection: FC = () => {
  return (
    <>
      <section className="relative">
        <Image
          width={400}
          height={400}
          src="/images/background-japan.png"
          alt="hero-background"
          className="absolute z-0 left-0 top-0 w-full h-full object-cover object-center"
          priority={true}
        />
        <div className="px-6 md:px-14 lg:px-16">
          <div className="w-full max-w-[1440px] mx-auto relative pt-10 pb-10 xl:pb-12">
            <div className="flex flex-col-reverse lg:flex-row justify-between">
              <div className="w-full self-center">
                <h1 className="w-full xl:min-w-[720px] md:text-[44px] md:leading-[54px] text-center lg:text-start text-white text-2xl font-bold leading-[34px]">
                  YUKS KERJA DULU DI <br />
                  JEPANG & KOREA, BERSAMA KERJADILUAR.ID !!
                </h1>
                <h2 className="w-full md:text-[28px] md:leading-[38px] text-center lg:text-start text-gold-base text-xl font-bold leading-[27px] pt-6">
                  Kami urus & jamin kamu pasti dapat kerja diluar, <br />
                  gaji ratusan juta, dalam 1-2 tahun !!
                </h2>
                <div className="flex flex-col md:flex-row justify-center lg:justify-start mt-6 gap-4">
                  <Link
                    href="/auth/register"
                    className="flex justify-center items-center bg-red-base text-white text-lg font-semibold py-3 px-8 rounded-lg border-2 border-white hover:bg-crimson-base hover:border-crimson-base transition-all"
                  >
                    Daftar Sekarang <FaArrowRight className="ml-2" />
                  </Link>
                  <Link
                    href="/semua-fitur"
                    className="flex justify-center items-center bg-amber-base text-neutral-800 text-lg font-semibold py-3 px-8 rounded-lg border-2 border-black hover:bg-opacity-80 transition-all"
                  >
                    Lihat Program <FaPlay className="ml-2" />
                  </Link>
                </div>
                <div className="max-w-xl mx-auto lg:mx-0 bg-crimson-base text-white justify-center lg:justify-start text-center text-sm md:text-base font-medium px-6 py-3 mt-10 rounded-md shadow-lg hover:translate-y-[-5px] hover:bg-crimson-base/80 transition-all">
                  <p>
                    Untuk tahun 2025, Kerjadiluar.id fokus pada kerja di Jepang
                    & Korea. Untuk negara lain, akan diluncurkan pada tahun 2026
                  </p>
                </div>
              </div>
              <div className="w-full flex justify-center self-center">
                <Image
                  width={600}
                  height={600}
                  src="/images/hero-cewe.png"
                  alt="hero-image"
                  className="w-full h-full pb-8 md:h-4/5 md:w-4/5 lg:w-full lg:h-full"
                  quality={100}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>

    // <section className="relative min-h-[650px]">
    //   {/* Background Image */}
    //   <Image
    //     width={400}
    //     height={400}
    //     src="/images/background-japan.png" // Pastikan file ini ada di folder /public/assets/
    //     alt="hero-backgroundd"
    //     className="absolute z-0 left-0 top-0 w-full h-full object-cover object-center"
    //     priority={true}
    //   />

    //   {/* Content */}
    //   <div className="max-w-[1440px] mx-auto relative">
    //     <div className="flex flex-col-reverse lg:flex-row justify-between">
    //       {/* Text Section */}
    //       <div className="w-full lg:w-full self-center 2xl:px-0">
    //         <h1 className="w-full xl:min-w-[720px] text-white text-2xl md:text-[44px] font-bold leading-[34px] md:leading-[54px] text-center md:text-start">
    //           Bersiap Kerja di Jepang Bersama kerjadiluar.id!
    //         </h1>
    //         <h2 className="w-full text-white text-xl md:text-[28px] font-bold leading-[27px] md:leading-[38px] text-center md:text-start pt-6">
    //           Ikuti kursus bahasa & keterampilan, lalu melangkah ke peluang
    //           kerja di luar negeri.
    //         </h2>

    //         {/* CTA Buttons */}
    //         <div className="flex justify-center md:justify-start gap-4 mt-2 lg:mt-6">
    //           <Link
    //             href="/auth/register"
    //             className="flex items-center bg-red-base text-white text-sm lg:text-lg font-semibold py-2 px-4 lg:py-3 lg:px-8 rounded-lg border border-white hover:bg-[#e7788a] transition"
    //           >
    //             Daftar Sekarang <FaArrowRight className="ml-2" />
    //           </Link>
    //           <Link
    //             href="/auth/register"
    //             className="flex items-center bg-gold-base text-neutral-800 text-sm lg:text-lg font-semibold py-2 px-4 lg:py-3 lg:px-8 rounded-lg border border-gold-base hover:bg-[#f4c93c] transition"
    //           >
    //             Lihat Program <FaPlay className="ml-2" />
    //           </Link>
    //         </div>
    //       </div>

    //       {/* (Optional) Hero Image Section */}
    //       <div className="w-full flex justify-center self-center">
    //         <Image
    //           width={600}
    //           height={600}
    //           src="/images/hero-cewe.png"
    //           alt="hero-image"
    //           className="w-full h-full pb-8 md:h-4/5 md:w-4/5 lg:w-full lg:h-full"
    //           quality={100}
    //         />
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
};

export default HeroSection;
