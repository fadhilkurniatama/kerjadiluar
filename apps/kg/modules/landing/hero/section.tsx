import { Button } from '@kampus-gratis/components/atoms';
import { ProdiCardHero } from '../../../components/landing-page/card-prodi';
import { url } from 'inspector';
import Image from 'next/image';
import React, { FC } from 'react';
import { MahasiswaCardHero } from '../../../components/landing-page/card-mahasiswa';
import { AiOutlineSearch } from 'react-icons/ai';
import HeroBg from '../../../public/images/hero-background.svg';
import Link from 'next/link';

const HeroSection: FC = () => {
  return (
    <>
      <section className="relative">
        <Image
          src={HeroBg}
          alt={'hero-background'}
          className="absolute z-0 left-0 top-0 w-full h-full object-cover object-center"
          priority={true}
        />
        <div className="max-w-[1440px] mx-auto relative">
          <div className="pt-12 px-6 lg:px-0">
            <div className="flex flex-wrap">
              <div className="w-full md:w-1/2 self-center px-6 2xl:px-0">
                <h1 className="w-full md:w-[751px] md:text-[44px] md:leading-[54px] text-center md:text-start text-white text-2xl font-bold leading-[34px]">
                  Pendidikan Berkualitas Tanpa Biaya
                </h1>
                <h2 className="w-full md:w-[751px] md:text-[28px] md:leading-[38px] text-center md:text-start text-orange-base text-xl font-bold leading-[27px] pt-6">
                  Kuliah, Pelatihan, Magang, dan Kerja Part Time
                </h2>
                <div className="w-full md:w-[720px] text-center md:text-start text-neutral-50 text-xl font-normal leading-relaxed pt-6">
                  Platform Pendidikan Tinggi Gratis Pertama di Indonesia
                </div>
                <div className="w-full md:w-[720px] text-center md:text-start text-neutral-50 text-xl font-normal leading-relaxed pt-6">
                  Akses Bebas Belajar Bagi Semua, TANPA SYARAT.
                </div>
                <div className="justify-center flex mt-6 md:justify-start">
                  {/* <Button
                    type="button"
                    className="text-white bg-orange-base py-3 px-12 text-lg font-semibold rounded-lg"
                  >
                    Coba Sekarang - Gratis
                  </Button> */}
                  <Link
                    href="/semua-fitur"
                    className="text-white flex justify-center items-center bg-orange-base py-3 px-8  text-lg font-semibold rounded-lg"
                  >
                    Telusuri Program Kami <AiOutlineSearch className="ml-2" />
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-full md:flex md:justify-center lg:w-1/2">
                <Image
                  width={0}
                  height={0}
                  src="/images/hero-image-1.png"
                  sizes="100vw"
                  alt="hero section"
                  priority
                  style={{ width: '500px', height: 'auto' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
