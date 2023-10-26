import React, { ReactElement, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useRecoilState, useRecoilValue } from "recoil";
import { filterOptionDictionary, filterPanduanKamus } from "../../../../recoil/selectors/kampus-kamus-gratis";
import { Combobox } from "@headlessui/react";
import { queryOptionDictionary } from "../../../../recoil/atoms/kamus-kampus-gratis";
import Link from "next/link";
import { AiOutlineSearch } from "react-icons/ai";


export const ContentSection = (): ReactElement => {
  const params = useParams();
  const getOption = useRecoilValue(filterOptionDictionary(params.slug as unknown as string));
  const [query, setQuery] = useRecoilState(queryOptionDictionary);
  const getSemuaKamus = useRecoilValue(filterPanduanKamus); 
  const [selectedKamus, setSelectedKamus] = useState("")
  return (
<div className="flex flex-col px-6 md:px-8 lg:px10 mt-[30px] mb-[50px]">
      <div className="col-span-1 ">
        <div className="title">
          <h1 className=" text-[50px] font-[700]">Kamus Kampus Gratis </h1>
          <p className="text-[14px] font-[400] text-neutral-500 dark:text-white">
            Berupa video tutorial penggunaan dan fungsi fitur yang ada di Website KG
          </p>
        </div>
        <div className="lg:w-[700px] h-[56px] w-full rounded-[8px] mt-[48px] flex items-center gap-4 flex-wrap z-10 relative">
        <Combobox value={selectedKamus} onChange={setSelectedKamus}>
          <div  className={"w-full flex bg-neutral-100 h-[56px] pl-6 focus:outline-none rounded-[8px]"}>
            <div className="flex items-center justify-item-center">
            <AiOutlineSearch className="text-2xl  text-neutral-400"  />
            </div>
          <Combobox.Input onChange={(event) => setQuery(event.target.value) } value={query} placeholder="Search" className={'w-full ml-3 bg-neutral-100 focus:outline-none'}/>
          </div>
      <Combobox.Options className={"w-full"}>
        <div className="bg-neutral-100 rounded-[8px]">
        {getSemuaKamus.map((dummy: any, i : any) => (
          <Link href={"/panduan/kamus-kampus-gratis/" + dummy.slug} key={i} className={"w-full"}>
          <Combobox.Option key={i} value={dummy.title} className={"py-3 block z-10 hover:bg-neutral-200 pl-6 rounded-[8px]"}>
            {dummy.title}
          </Combobox.Option>
          </Link>
        ))}
        </div>
      </Combobox.Options>
    </Combobox>
    </div>
        {/* <div className="search lg:w-[700px] h-[56px] w-full bg-neutral-100  rounded-[8px] mt-[48px] flex items-center gap-4  ">
        <AiOutlineSearch className="text-2xl  text-neutral-400 ml-4"  />
          <input
            type="text"
            name=""
            id=""
            placeholder="Cari informasi"
            className=" bg-neutral-100 w-full focus:outline-none"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
            
        </div> */}
        
        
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
