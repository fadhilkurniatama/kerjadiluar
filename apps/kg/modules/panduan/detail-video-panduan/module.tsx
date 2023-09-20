"use client"

import { BaseLayout, BreadCrumb } from "../../../components";
import { ReactElement } from "react";
import { ContentSection } from "./content/content";
import { registrationVideoBreadCumbs } from "./constant";
import { LayoutFooter } from "../../../components/footer";
import { useGuideVideo } from "apps/kg/hooks/video-panduan/hooks";


export const DetailVideoPanduanModule = (): ReactElement => {
  const { getGuideVideo } = useGuideVideo();
  
  return (
    <BaseLayout>
      <BreadCrumb items={registrationVideoBreadCumbs} />
      <ContentSection data={getGuideVideo}/>
      <LayoutFooter/>
    </BaseLayout>
  );
};
