import { ReactElement } from "react";
import Link from "next/link";
import Image from "next/image";

import { Card } from "@kampus-gratis/components/molecules";
import { useGuideVideo } from "apps/kg/hooks/video-panduan/hooks";
import { filterPanduanVideo } from "apps/kg/recoil/selectors/video-panduan";
import { useRecoilValue } from "recoil";

export const ContentSection = (): ReactElement => {
    const getSemuaVideo = useRecoilValue(filterPanduanVideo);
  return (
    <div className="w-full px-6 md:px-8 lg:px-16 max-w-[1440px] mx-auto 2xl:px-0">
      <div className="md:mt-[24px] mt-0 mb-[54px] justify-between grid lg:grid-cols-3 md:grid-cols-2 lg:gap-x-8 md:gap-x-8 md:gap-y-5 gap-y-5">
        {getSemuaVideo.slice(0, 6).map((item, i) => {
          return (
            <Link href={`/panduan/video-panduan/${item.videoId}`} key={i}>
              <Card
                className="relative w-full min-h-min dark:bg-[#232529] shadow-[#969696]/10 rounded-lg px-3 shadow-md"
                src={`https://i.ytimg.com/vi/${item.videoId}/hq720.jpg`}
                imgwidth={380}
                imgheight={170}
                imgStyle="w-full rounded-[8px]"
                hasImage={true}
                titleStyle={"text-xl font-bold mt-2"}
                title={item.titleVideo}
                icon={
                  <div className="absolute bottom-[60%] left-[45%]">
                    <Image src="/images/panduan/play-button.svg" width={30} height={30} alt="play button" />
                  </div>
                }
              >
                <p className="w-full text-sm font-base mt-3.5 dark:text-white text-black">
                  {item.descVideo?.substring(0, 80)} ...
                </p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
