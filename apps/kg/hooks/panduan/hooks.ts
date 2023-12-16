"use client"

import { videoGuideState } from "../../recoil/atoms/video-panduan";
import { bookGuideState } from "../../recoil/atoms/buku-panduan";
import { TBookGuidesDetailResponse, TBookGuidesResponse, TuseBukuPanduan, bookGuideType, videoGuideTypesResponse } from "../../types/panduan";
import { useRecoilState } from "recoil";
import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { detailPanduanBukuGetRequest, panduanBukuGetRequest } from "./request";

type GuideBook = {
    setGuideVideo: (val: Array<bookGuideType>) => void;
    getGuideVideo: Array<bookGuideType>;
  };

  export const useGetBukuPanduan = (
    ): UseQueryResult<TBookGuidesResponse> =>
      useQuery({
        queryKey: ['panduan-book-get'],
        queryFn: async () => await panduanBukuGetRequest(),
      });

  export const useGuideBook = (): TuseBukuPanduan => {
    const [get, set] = useRecoilState(bookGuideState);
    return {
      setBookData: (val: TBookGuidesResponse) => set(val),
      getBookData: get,
    };
  };  

  export const useGetDetailBukuPanduan = (
    id: string
    ): UseQueryResult<TBookGuidesDetailResponse> =>
      useQuery({
        queryKey: ['detail-panduan-book-get'],
        queryFn: async () => await detailPanduanBukuGetRequest(id),
      });