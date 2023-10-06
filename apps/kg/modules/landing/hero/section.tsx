import { Button } from '@kampus-gratis/components/atoms';
import { ProdiCardHero } from '../../../components/landing-page/card-prodi';
import { url } from 'inspector';
import Image from 'next/image';
import React, { FC } from 'react';
import { MahasiswaCardHero } from '../../../components/landing-page/card-mahasiswa';
import { AiOutlineSearch } from 'react-icons/ai';
import HeroBg from '../../../public/images/hero-background.svg';

const HeroSection: FC = () => {
  return (
    <>
      <section
        className="relative"
      >
        <Image src={HeroBg} alt={'hero-background'} className='absolute z-0 left-0 top-0 w-full h-full object-cover object-center' priority={true}/>
        <div className="max-w-[1440px] mx-auto relative">
          <div className="pt-12 px-6 lg:px-0">
            <div className="flex flex-wrap">
              <div className="w-full md:w-1/2 self-center px-6 2xl:px-0">
                <h1 className="w-full md:w-[751px] md:text-[44px] md:leading-[54px] text-center md:text-start text-white text-2xl font-bold leading-[34px]">
                Pendidikan Berkualitas Tanpa Biaya
                </h1>
                <h2 className="w-full md:w-[751px] md:text-[28px] md:leading-[38px] text-center md:text-start text-orange-base text-xl font-bold leading-[27px] pt-6">
                Kampus Gratis, Magang, dan Partime
                </h2>
                <div className="w-full md:w-[720px] text-center md:text-start text-neutral-50 text-xl font-normal leading-relaxed pt-6">
                Platform Pendidikan Tinggi Gratis Pertama di Indonesia. Dengan akses belajar yang mudah bagi semua tanpa syarat
                </div>
                <div className="justify-center flex mt-6 md:justify-start">
                  {/* <Button
                    type="button"
                    className="text-white bg-orange-base py-3 px-12 text-lg font-semibold rounded-lg"
                  >
                    Coba Sekarang - Gratis
                  </Button> */}
                  <Button
          type="button"
          className="text-white flex justify-center items-center bg-orange-base py-3 px-8  text-lg font-semibold rounded-lg"
        >
          Telusuri Program Kami{' '}
          <AiOutlineSearch className='ml-2'/>
        </Button>
                </div>
              </div>
              <div className="w-full md:w-full md:flex md:justify-center lg:justify-end lg:px-8 lg:w-1/2 relative">
                <Image
                  src="/images/hero-image-1.png"
                  alt="hero image"
                  sizes="100vw"
                  width={0}
                  height={0}
                  priority={true}
                  style={{ width: '500px', height: 'auto' }}
                />
                {/* <div className='absolute left-0 bottom-20  md:bottom-20 md:left-20 '>
                <ProdiCardHero/>
                </div>
                <div className='absolute right-0 bottom-10  md:bottom-10 md:right-10'>
                <MahasiswaCardHero/>
                </div> */}
               
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
