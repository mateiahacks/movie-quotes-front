import { AxiosResponse } from "axios";
import axios from "./axios";
import { Notification } from "@/types";

export const getNotifications = async (): Promise<
  AxiosResponse<Notification[]>
> => {
  return await axios.get("/api/notifications");
};
