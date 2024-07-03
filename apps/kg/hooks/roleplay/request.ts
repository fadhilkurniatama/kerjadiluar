import { api } from "../../config";
import { TRoleplayListResponse } from "../../types/roleplay";

export const roleplayListGetRequest = async (): Promise<TRoleplayListResponse> => {
    const { data } = await api.get(
        `v1/roleplays`
    );
    return data;
};