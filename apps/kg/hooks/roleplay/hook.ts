import { TMetaErrorResponse } from "@kampus-gratis/utils";
import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { TRoleplayListResponse } from "../../types/roleplay";
import { roleplayListGetRequest } from "./request";

export const useGetRoleplayList = (
): UseQueryResult<TRoleplayListResponse, TMetaErrorResponse> =>
    useQuery({
        queryKey: ['roleplay-list'],
        queryFn: async () => await roleplayListGetRequest(),
    });
