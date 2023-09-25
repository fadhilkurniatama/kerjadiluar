import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { TSubjectDetailsResponse } from "../../../types/subjectDetails";
import { TMetaErrorResponse } from "@kampus-gratis/utils";
import { subjectDetailsGetRequest } from "./request";

export const useGetSubjectDetailsById = (
  id: string | number,
): UseQueryResult<TSubjectDetailsResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ["subject-details-get", id],
    queryFn: async () => await subjectDetailsGetRequest(id),
  });
