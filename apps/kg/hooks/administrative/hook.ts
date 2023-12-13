import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { TProvinceResponse } from "../../types";
import { getProvinceRequest } from "./request";

export const useGetProvince = (): UseQueryResult<TProvinceResponse> =>
    useQuery({
        queryKey: ['get-all-province'],
        queryFn: async () => await getProvinceRequest(),
    });