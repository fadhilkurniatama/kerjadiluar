"use client"

import { bookGuideState } from "../../recoil/atoms/buku-panduan";
import { bookGuideType } from "../../types/panduan";
import { useRecoilState } from "recoil";

type GuideBook = {
    setGuideVideo: (val: Array<bookGuideType>) => void;
    getGuideVideo: Array<bookGuideType>;
  };

  export const useGuideVideo = (): GuideBook => {
    const [get, set] = useRecoilState(bookGuideState);
    return {
      setGuideVideo: (val: Array<bookGuideType>) => set(val),
      getGuideVideo: get,
    };
  };  