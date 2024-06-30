import { TMetaErrorResponse } from "@kampus-gratis/utils";
import { UseMutationResult, UseQueryResult, useMutation, useQuery } from "@tanstack/react-query";
import { TAssesmenListResponse, TAssesmenTakeResponse, TAssesmenTakeWithIdPayload } from "../../types/asesmen";
import { assesmenListGetRequest, assesmenTake } from "./request";

export const useGetAssesmenList = (
): UseQueryResult<TAssesmenListResponse, TMetaErrorResponse> =>
    useQuery({
        queryKey: ['assesmen-list'],
        queryFn: async () => await assesmenListGetRequest(),
    });

export const useTakeAssesmen = (): UseMutationResult<
    TAssesmenTakeResponse,
    TMetaErrorResponse,
    TAssesmenTakeWithIdPayload,
    TAssesmenTakeResponse
> => {
    return useMutation({
        mutationKey: ['take-assesmen'],
        mutationFn: async (payload) => await assesmenTake(payload.id, payload.payload),
    });
};
