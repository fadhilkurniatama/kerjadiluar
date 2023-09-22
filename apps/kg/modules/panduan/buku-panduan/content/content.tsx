import React, { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRecoilValue } from "recoil";
import { filterPanduanBook } from "../../../../recoil/selectors/buku-panduan";

export const ContentSection = (): ReactElement => {
  const getSemuaBook = useRecoilValue(filterPanduanBook);
  return (
    <div className="w-full px-6 md:px-8 lg:px-20 max-w-[1440px] mx-auto">
      <div className="md:mt-8 mb-[54px] bg-[#F5F5F5] p-4">
        {getSemuaBook.map((item, index) => {
          return (
            <Link key={index} href={item.href as string}>
              <div className="content bg-white dark:bg-[#232529] w-full h-[54px] shadow-md rounded-[8px] flex justify-between items-center p-[24px] mt-[16px]">
                <h1 className="font-[600] text-[14px] md:text-[16px] dark:text-white">{item.title}</h1>
                <Image src={item.img as string} alt={"book"} width={30} height={30} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
