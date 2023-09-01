'use client'

import { TMetaErrorResponse } from "@kampus-gratis/utils";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { TArticleResponse, TuseArticleData } from "../../types/articles";
import { articleGetRequest } from "./request";
import { useRecoilState } from "recoil";
import { articleDataState } from "apps/kg/recoil/atoms/article";


export const useGetArticle = (page: number, limit: number): UseQueryResult<TArticleResponse, TMetaErrorResponse> => useQuery({
    queryKey: ["article-get"],
    queryFn: async () => await articleGetRequest(page, limit),
   
})

export const useArticleData = (): TuseArticleData => {
    const [get, set] = useRecoilState(articleDataState)
    return {
        getArticleData: get,
        setArticleData: (val) => set(val),
    }
}