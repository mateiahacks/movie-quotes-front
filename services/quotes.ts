import { AxiosResponse } from "axios";
import axios from "./axios";
import { QuoteFilter } from "@/types";

export const getQuotes = async (
  filters: QuoteFilter
): Promise<AxiosResponse> => {
  return await axios.get(`/api/quotes`, { params: filters });
};

export const createQuote = async (data: FormData): Promise<AxiosResponse> => {
  return await axios.post("/api/quotes", data);
};
export const updateQuote = async (
  id: number,
  data: FormData
): Promise<AxiosResponse> => {
  return await axios.post(`/api/quotes/${id}`, data);
};

export const deleteQuote = async (id: number): Promise<AxiosResponse> => {
  return await axios.delete(`/api/quotes/${id}`);
};

export const like = async (id: number): Promise<AxiosResponse> => {
  return await axios.post(`/api/quotes/${id}/like`);
};

export const dislike = async (id: number): Promise<AxiosResponse> => {
  return await axios.delete(`/api/quotes/${id}/dislike`);
};

export const postComment = async (
  id: number,
  content: string
): Promise<AxiosResponse> => {
  return await axios.post(`/api/quotes/${id}/comment`, { content });
};
