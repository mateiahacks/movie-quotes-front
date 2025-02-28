import { AxiosResponse } from "axios";
import axios from "./axios";
import { QuoteFilter } from "@/types";

export const getQuotes = async (
  filters: QuoteFilter
): Promise<AxiosResponse> => {
  return await axios.get(`/api/quotes`, { params: filters });
};
