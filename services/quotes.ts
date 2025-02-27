import { AxiosResponse } from "axios";
import axios from "./axios";

export const getQuotes = async (page: number): Promise<AxiosResponse> => {
  return await axios.get(`/api/quotes?page=${page}`);
};
