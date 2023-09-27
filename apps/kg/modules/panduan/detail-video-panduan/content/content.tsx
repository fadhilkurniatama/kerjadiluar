"use client"

import { FC, Fragment, ReactElement } from "react";
import { useRecoilValue } from "recoil";

import { redirect, useParams, useRouter } from "next/navigation";


import { YoutubeSection } from "../youtube/youtube";
import { Description } from "../description/description";
// import { ListVideo } from "../list-video/listVideo";
import { filterOption } from "../../../../recoil/selectors/detail-video-panduan";
import { videoGuideTypes } from "../../../../types/panduan";

interface ContentSectionProps {
  data: videoGuideTypes[];
}


export const ContentSection: FC<ContentSectionProps> = (): ReactElement => {
  
  const params = useParams()

  const idAvailable = params.videoId
  
  const getOption = useRecoilValue(filterOption(idAvailable as unknown as string));
  return (
    <Fragment>
      {getOption.map((item, index) => {
   const parts = item.url.split('=');
   const videoId = parts.pop();
        
        // if(idAvailable != item.videoId as any){
        //   redirect("/panduan/video-panduan")
        // }
        return (
          <div
            key={index}
            className="lg:flex gap-[68px] xl:flex-nowrap lg:flex-wrap lg:px-[70px] p-5 max-w-[1440px] mx-auto 2xl:px-0 mb-8"
          >
            <div className="w-full">
              <YoutubeSection videoId={videoId as string} />

              <Description titleVideo={item.title as string} descVideo={item.description as string} />
            </div>
            {/* <div className="w-full">
              <ListVideo />
            </div> */}
          </div>
        );
      })}
    </Fragment>
  );
};

