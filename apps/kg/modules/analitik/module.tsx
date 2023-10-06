"use client"

import { BreadCrumb } from "../../components";
import { FC, ReactElement } from "react";
import { AnalyticBreadcumbs } from "./constant";
import { SidebarSection } from "./sidebar/sidebar";
import { MainSection } from "./main/main";

export const AnalyticModule: FC = (): ReactElement => {
  return (
    <section className="min-h-[140vh] bg-[#FAFAFA] w-full max-w-[1440px] mx-auto">
      <BreadCrumb items={AnalyticBreadcumbs} bgColor="bg-grey-100" />
      <section className="grid grid-cols-3 gap-6 px-8 md:px-14 lg:px-16">
        <SidebarSection />
        <MainSection />
      </section>
    </section>
  );
};
