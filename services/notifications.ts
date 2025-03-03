import { AxiosResponse } from "axios";
import axios from "./axios";
import { Notification } from "@/types";

export const getNotifications = async (): Promise<
  AxiosResponse<Notification[]>
> => {
  return await axios.get("/api/notifications");
};

export const markOneRead = async (id: number): Promise<AxiosResponse> => {
  return await axios.post(`/api/notifications/${id}/mark-one-read`);
};

export const markAllRead = async (): Promise<AxiosResponse> => {
  return await axios.post("/api/notifications/mark-all-read");
};
