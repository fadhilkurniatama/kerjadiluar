import { ReactElement } from "react";
import Image from "next/image";
import { AiOutlineSearch } from "react-icons/ai";
// import PanduanHero from "../../../public/images/panduan/panduan-hero.svg"


export const HeroSection = (): ReactElement => {
  return (
    <div className="md:grid md:grid-cols-2 md:gap-10 md:px-14 2xl:px-0 px-6 bg-white max-w-[1440px] mx-auto">
      <div className="col-span-1 ">
        <div className="title">
          <h1 className="text-[50px] font-[700]">Panduan</h1>
          <p className="text-[20px] font-light text-neutral-500 dark:text-white">
            Cari informasi penggunaan website Kampus Gratis di sini
          </p>
        </div>
        <div className="seacrh lg:w-[700px] h-[56px]  bg-[#F5F5F5]  rounded-[8px] mt-[48px] flex items-center gap-4 border-gray-300 border">
        <AiOutlineSearch className="text-2xl  text-neutral-400 ml-4"  />
          <input
            type="text"
            name=""
            id=""
            placeholder="Cari informasi"
            className=" bg-[#F5F5F5] w-full focus:outline-none"
          />
        </div>
      </div>
      <div className="col-span-1 grid place-content-end lg:-mt-10">
        <Image src="/images/panduan/panduan-hero.svg" width={335} height={335} alt={"panduan"} className={"lg:w-full h-full"} />
      </div>
    </div>
  );
};
