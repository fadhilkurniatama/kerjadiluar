"use client"

import { ReactElement, useState } from "react";

import { Card } from "@kampus-gratis/components/molecules";

import { useGuideDictionary } from "../../../../hooks/kamus-kampus-gratis/hook";


export const Sidebar = (): ReactElement => { 

  const { getGuideDictionary } = useGuideDictionary();

  return (
    <div className="px-6 md:px-8 lg:px-16 mb-10">
      <h1 className=" text-[20px] font-[700] mb-2">Kamus Populer</h1>
      <div className="grid grid-cols-2 lg:grid-cols-1 md:grid-cols-3 gap-2 lg:gap-0 md:gap-4">
         {getGuideDictionary.map((dummy: any, i : any) => {
          return (
            <Card
              key={i}
              href={`/panduan/kamus-kampus-gratis/${dummy.slug}`}
              hasImage={false}
              title={dummy.title}
              titleStyle="font-bold text-[16px]"
              className="bg-neutral-100 rounded-lg max-w-xs my-2 min-h-max "
            >
              <p className="text-[12px] font-normal line-clamp-3 ">{dummy.description}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
