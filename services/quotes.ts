import { Quote } from "@/types";
import { AxiosResponse } from "axios";
import axios from "./axios";

export const getQuotes = async (): Promise<AxiosResponse<Quote[]>> => {
  return await axios.get("/api/quotes").then((res) => res.data);
};
