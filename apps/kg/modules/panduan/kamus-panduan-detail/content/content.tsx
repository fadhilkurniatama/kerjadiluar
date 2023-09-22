import React, { ReactElement } from "react";
import { useParams, useRouter } from "next/navigation";
import { useRecoilValue } from "recoil";
import { filterOptionDictionary } from "../../../../recoil/selectors/kampus-kamus-gratis";
import { AiOutlineSearch } from "react-icons/ai";


export const ContentSection = (): ReactElement => {
  const params = useParams();
  const getOption = useRecoilValue(filterOptionDictionary(params.slug as unknown as string));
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
{getOption.map((item, index) => {
        return (
          <div
            key={index}
            className="lg:w-[700px] w-full rounded-[8px] flex flex-col place-content-center my-5 bg-neutral-100 shadow-smdark:text-white  p-4"
          >
            <div className="font-bold text-xl my-1">{item.title}</div>
            <div className="font-medium my-2 text-sm lg:text-base">{item.description}</div>
          </div>
        );
      })}
</div>
  );
};
