import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { TEventResponse } from "@/types/admin/leaderboard.d";
import { eventGetRequest } from "./request";
import { TMetaErrorResponse } from "@/utils";

export const useGetEvent = (): UseQueryResult<TEventResponse, TMetaErrorResponse> =>
    useQuery({
      queryKey: ['get-acarakampus'],
      queryFn: async () => await eventGetRequest(),
    });