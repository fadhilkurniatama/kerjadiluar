import { selectorFamily } from "recoil";
import { videoGuideState } from "../atoms/detail-video-panduan";

export const filterOption = selectorFamily({
    key: "filter-option-subject",
    get:
      (query: string) =>
      ({ get }) =>
        get(videoGuideState).filter((item) => (item.videoId as string).includes(query)),
  });