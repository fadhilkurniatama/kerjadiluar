"use client"

import { BaseLayout, BreadCrumb } from "../../../components";
import { ReactElement } from "react";
import { ContentSection } from "./content/content";
import { registrationVideoBreadCumbs } from "./constant";
import { LayoutFooter } from "../../../components/footer";


export const DetailVideoPanduanModule = (): ReactElement => {
  return (
    <BaseLayout>
      <BreadCrumb items={registrationVideoBreadCumbs} />
      <ContentSection />
      <LayoutFooter/>
    </BaseLayout>
  );
};
