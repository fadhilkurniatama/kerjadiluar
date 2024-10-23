import { api } from "../../config";
import { TNotificationResponse } from "../../types/notification";

export const notificationGetRequest = async (): Promise<TNotificationResponse> => {
    const { data } = await api.get(`/v1/notifications`);
    return data;
}