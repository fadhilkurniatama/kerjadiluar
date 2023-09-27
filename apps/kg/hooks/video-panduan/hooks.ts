"use client"

import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { videoGuideState } from "../../recoil/atoms/video-panduan";
import { TuseVideoPanduan, videoGuideTypes } from "../../types/panduan";
import { useRecoilState } from "recoil";
import { panduanVideoGetRequest } from "./request";

// type GuideVideo = {
//   setGuideVideo: (val: Array<videoGuideTypes>) => void;
//   getGuideVideo: Array<videoGuideTypes>;
// };

// export const useGuideVideo = (): GuideVideo => {
//   const [get, set] = useRecoilState(videoGuideState);
//   return {
//     setGuideVideo: (val: Array<videoGuideTypes>) => set(val),
//     getGuideVideo: get,
//   };
// };

export const useGetVideoPanduan = (
): UseQueryResult<videoGuideTypes> =>
  useQuery({
    queryKey: ['panduan-vide-get'],
    queryFn: async () => await panduanVideoGetRequest(),
  });

export const useVideoData = (): TuseVideoPanduan => {
  const [get, set] = useRecoilState(videoGuideState);
  return {
    getVideoData: get,
    setVideoData: (val) => set(val),
  };
};