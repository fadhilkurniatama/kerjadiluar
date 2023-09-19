"use client"

import { FC, Fragment, ReactElement } from "react";
import { useRecoilValue } from "recoil";

import { useParams, useRouter } from "next/navigation";


import { YoutubeSection } from "../youtube/youtube";
import { Description } from "../description/description";
import { ListVideo } from "../list-video/listVideo";
import { filterOption } from "../../../../recoil/selectors/detail-video-panduan";

export const ContentSection: FC = (): ReactElement => {
  const params = useParams()

  console.log(params);
  
  const getOption = useRecoilValue(filterOption(params.videoId as unknown as string));
  return (
    <Fragment>
      {getOption.map((item, index) => {
        return (
          <div
            key={index}
            className="lg:flex gap-[68px] xl:flex-nowrap lg:flex-wrap lg:px-[70px] p-5 max-w-[1440px] mx-auto 2xl:px-0 mb-8"
          >
            <div className="w-full">
              <YoutubeSection videoId={item.videoId} />
              <Description titleVideo={item.titleVideo} descVideo={item.descVideo} />
            </div>
            <div className="w-full">
              <ListVideo />
            </div>
          </div>
        );
      })}
    </Fragment>
  );
};
