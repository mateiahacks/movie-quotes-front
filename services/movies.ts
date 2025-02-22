import { AxiosResponse } from "axios";
import axios from "./axios";
import { Movie } from "@/types";

export const getMovies = async (): Promise<AxiosResponse<Movie[]>> => {
  return await axios.get("/api/movies").then((res) => res.data);
};
