import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { TNotificationResponse } from "../../types/notification";
import { notificationGetRequest } from "./request";


export const useGetNotification = (): UseQueryResult<TNotificationResponse> => {
    return useQuery({
        queryKey: ['get-notification'],
        queryFn: async () => await notificationGetRequest(),
    });
}