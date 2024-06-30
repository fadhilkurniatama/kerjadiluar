import { api } from "../../config";
import { TAssesmenListResponse, TAssesmenTakePayload, TAssesmenTakeResponse } from "../../types/asesmen";

export const assesmenListGetRequest = async (): Promise<TAssesmenListResponse> => {
    const { data } = await api.get(
        `v1/student/assessments`
    );
    return data;
};

export const assesmenTake = async (
    id: string,
    payload: TAssesmenTakePayload
): Promise<TAssesmenTakeResponse> => {
    const { data } = await api.post(`v1/student/assessments/${id}/request`, payload);

    console.log(data)
    return data;
};