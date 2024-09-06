import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { FaArrowRight, FaTelegram, FaWhatsapp } from 'react-icons/fa';
import HeroBg from '../../../public/images/hero-background.svg';
import VideoPanduanModal from './video-modal';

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
          <div className="pt-0 md:pt-4 md:px-8 pb-28 xl:pb-12 2xl:px-0">
            <div className="flex flex-col-reverse lg:flex-row justify-between">
              <div className="w-full lg:w-full px-6 self-center 2xl:px-0">
                <h1 className="w-full xl:min-w-[720px] md:text-[44px] md:leading-[54px] text-center md:text-start text-white text-2xl font-bold leading-[34px]">
                  Kuliah & Pendidikan
                  <span className="text-orange-base"> Online</span>,
                  Berkualitas, Bebas Biaya
                </h1>
                <h2 className="w-full md:text-[28px] md:leading-[38px] text-center md:text-start text-orange-base text-xl font-bold leading-[27px] pt-6">
                  Kuliah, Pelatihan, Magang, Kerja Part-Time, Dapat Konversi SKS
                </h2>
                <div className="w-full text-center md:text-start text-neutral-50 text-sm lg:text-xl font-normal leading-relaxed pt-2 lg:pt-6">
                  Platform Pendidikan Tinggi Gratis Pertama di Indonesia.
                </div>
                <div className="w-full text-center md:text-start text-neutral-50 text-sm lg:text-xl font-normal leading-relaxed">
                  Akses Bebas Belajar Bagi Semua.
                </div>
                <div className="justify-center flex mt-2 lg:mt-6 md:justify-start gap-4">
                  <Link
                    href="/auth/register"
                    className="flex justify-center items-center bg-green-600 py-2 px-4 lg:py-3 lg:px-8 text-sm lg:text-lg rounded-lg font-semibold text-white border border-green-200 text-green-50 hover:bg-green-600/80 transition"
                  >
                    Daftar Kuliah <FaArrowRight className="ml-2" />
                  </Link>
                  <Link
                    href="/auth/register"
                    className="text-white flex justify-center items-center bg-transparent py-2 px-4 lg:py-3 lg:px-8 text-sm lg:text-lg rounded-lg font-semibold text-neutral-800 border border-white hover:bg-neutral-100/10 transition"
                  >
                    Daftar Bootcamp
                  </Link>
                  <VideoPanduanModal />
                </div>
                <div className="space-y-2 mt-6 bg-[#a9d6e5] rounded-xl py-4 px-6 text-[#000814] w-max border shadow-sm mx-auto md:mx-0">
                  <div className="w-full text-center font-semibold text-sm lg:text-xl leading-relaxed">
                    Gabung Grup WhatsApp & Telegram
                  </div>
                  <div className="justify-center items-center flex mt-2 lg:mt-6 md:justify-start gap-x-4 gap-y-2 flex-col md:flex-row">
                    <Link
                      href="https://chat.whatsapp.com/KOT3DA2jGAD9i3itYw5bjl"
                      target="_blank"
                      className="flex justify-center items-center bg-[#2a9d8f] py-2 px-4 lg:py-3 lg:px-8 text-xs w-max lg:text-lg rounded-lg font-semibold text-white  text-green-50 hover:bg-[#2a9d8f]/80 transition"
                    >
                      WA Grup Kuliah <FaWhatsapp className="ml-2" />
                    </Link>
                    <Link
                      href="https://t.me/+GY8KkO-tDyo3OWI1"
                      target="_blank"
                      className="flex justify-center items-center py-2 px-4 lg:py-3 lg:px-8 text-xs w-max lg:text-lg rounded-lg font-semibold transition bg-[#118ab2] text-white"
                    >
                      Telegram Kuliah <FaTelegram className="ml-2" />
                    </Link>
                    <Link
                      href="https://chat.whatsapp.com/ClcAOufMRidAdfHbolZced"
                      target="_blank"
                      className="flex justify-center items-center bg-[#023e8a] py-2 px-4 lg:py-3 lg:px-8 text-xs w-max lg:text-lg rounded-lg font-semibold text-white  text-green-50 hover:bg-[#023e8a]/80 transition"
                    >
                      WA Grup Bootcamp <FaWhatsapp className="ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-center self-center">
                <Image
                  width={600}
                  height={600}
                  src="/images/hero-image-landing-page.png"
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
  );
};

export default HeroSection;
