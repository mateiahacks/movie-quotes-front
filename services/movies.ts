import { AxiosResponse } from "axios";
import axios from "./axios";
import { Genre, Movie } from "@/types";

export const getMovies = async (
  word: string
): Promise<AxiosResponse<Movie[]>> => {
  return await axios
    .get("/api/movies", { params: { "filter[title]": word } })
    .then((res) => res.data);
};

export const getGenres = async (): Promise<AxiosResponse<Genre[]>> => {
  return await axios.get("/api/genres");
};

export const createMovie = async (data: FormData): Promise<AxiosResponse> => {
  return await axios.post("/api/movies", data);
};
export const updateMovie = async (
  id: number,
  data: FormData
): Promise<AxiosResponse> => {
  return await axios.post(`/api/movies/${id}`, data);
};

export const getMovie = async (id: number): Promise<AxiosResponse<Movie>> => {
  return await axios.get(`/api/movies/${id}`).then((res) => res.data);
};

export const deleteMovie = async (id: number): Promise<AxiosResponse> => {
  return await axios.delete(`/api/movies/${id}`);
};
