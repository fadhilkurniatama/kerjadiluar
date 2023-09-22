import { ReactElement } from "react";
import Image from "next/image";
import search from "../../assets/search.svg";
import { AiOutlineSearch } from "react-icons/ai";

export const ContentSection = (): ReactElement => {
  return (
    <div className="flex flex-col px-6 md:px-8 lg:px10 mt-[30px] mb-[50px]">
      <div className="col-span-1 ">
        <div className="title">
          <h1 className=" text-[50px] font-[700]">Kamus Kampus Gratis </h1>
          <p className="text-[14px] font-[400] text-neutral-500 dark:text-white">
            Berupa video tutorial penggunaan dan fungsi fitur yang ada di Website KG
          </p>
        </div>
        <div className="seacrh lg:w-[700px] h-[56px] w-full bg-neutral-100  rounded-[8px] mt-[48px] flex items-center gap-4  ">
        <AiOutlineSearch className="text-2xl  text-neutral-400 ml-4"  />
          <input
            type="text"
            name=""
            id=""
            placeholder="Cari informasi"
            className=" bg-neutral-100 w-full focus:outline-none"
          />
        </div>
      </div>
      <div className="col-span-1 grid place-content-center my-5 ">
        <Image src="/images/panduan/dictionary-empty.svg" width={450} height={300} alt={""} className={" lg:w-full h-full"} />
        <p className="w-full flex justify-center lg:px-20 text-neutral-700 dark:text-white font-semibold">
          Tidak ada riwayat pencarian
        </p>
      </div>
    </div>
  );
};
